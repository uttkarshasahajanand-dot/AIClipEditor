
import { OAuth2Client } from "google-auth-library";
import { NextRequest, NextResponse } from "next/server";
import {
  AUTH_COOKIE,
  REMEMBER_TTL,
  authCookieOptions,
} from "@/lib/server/auth-cookie";
import { connectDB } from "@/lib/server/db";
import { signAuthToken } from "@/lib/server/jwt";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GOOGLE_STATE_COOKIE = "google_oauth_state";

function getClient() {
  const clientId = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const redirectUri = process.env.GOOGLE_REDIRECT_URI;

  if (!clientId || !clientSecret || !redirectUri) {
    throw new Error("Google OAuth configuration is missing.");
  }

  return new OAuth2Client(clientId, clientSecret, redirectUri);
}

export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const savedState = request.cookies.get(GOOGLE_STATE_COOKIE)?.value;

  const loginUrl = new URL("/login", request.url);

  if (
    !code ||
    !state ||
    !savedState ||
    state !== savedState
  ) {
    loginUrl.searchParams.set("error", "google_auth_failed");
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(GOOGLE_STATE_COOKIE);
    return response;
  }

  try {
    const client = getClient();

    const { tokens } = await client.getToken(code);
    if (!tokens.id_token) {
      throw new Error("Google did not return an ID token.");
    }

    const ticket = await client.verifyIdToken({
      idToken: tokens.id_token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (
      !payload ||
      !payload.sub ||
      !payload.email ||
      !payload.email_verified ||
      !payload.name
    ) {
      throw new Error("Google account information is incomplete.");
    }

    const googleId = payload.sub;
    const email = payload.email.trim().toLowerCase();
    const name = payload.name.trim();

    await connectDB();

    let user = await User.findOne({
      $or: [{ googleId }, { email }],
    });

    if (user) {
      if (user.googleId && user.googleId !== googleId) {
        throw new Error("Google account does not match.");
      }

      if (!user.googleId) {
        user.googleId = googleId;
        await user.save();
      }
    } else {
      user = await User.create({
        name,
        email,
        googleId,
      });
    }

    const token = await signAuthToken(
      String(user._id),
      REMEMBER_TTL
    );

    const response = NextResponse.redirect(
      new URL("/app", request.url)
    );

    response.cookies.set(
      AUTH_COOKIE,
      token,
      authCookieOptions(true)
    );

    response.cookies.delete(GOOGLE_STATE_COOKIE);

    return response;
  } catch (error) {
    console.error(
      "[auth/google/callback]",
      error instanceof Error ? error.message : "Unknown error"
    );

    loginUrl.searchParams.set("error", "google_auth_failed");

    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete(GOOGLE_STATE_COOKIE);

    return response;
  }
}
