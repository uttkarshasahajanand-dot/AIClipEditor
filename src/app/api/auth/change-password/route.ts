
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE } from "@/lib/server/auth-cookie";
import { connectDB } from "@/lib/server/db";
import { verifyAuthToken } from "@/lib/server/jwt";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const json = (body: unknown, status: number) =>
  NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

export async function POST(request: NextRequest) {
  try {
    const token = request.cookies.get(AUTH_COOKIE)?.value;
    const userId = await verifyAuthToken(token);

    if (!userId) {
      return json({ error: "Please log in again." }, 401);
    }

    const body: unknown = await request.json();

    if (typeof body !== "object" || body === null || Array.isArray(body)) {
      return json({ error: "Invalid request." }, 400);
    }

    const raw = body as Record<string, unknown>;
    const currentPassword =
      typeof raw.currentPassword === "string" ? raw.currentPassword : "";
    const newPassword =
      typeof raw.newPassword === "string" ? raw.newPassword : "";
    const confirmPassword =
      typeof raw.confirmPassword === "string" ? raw.confirmPassword : "";

    if (!currentPassword || !newPassword || !confirmPassword) {
      return json({ error: "Please fill in all password fields." }, 400);
    }

    if (newPassword.length < 8 || newPassword.length > 72) {
      return json(
        { error: "New password must be between 8 and 72 characters." },
        400
      );
    }

    if (!/[A-Za-z]/.test(newPassword) || !/\d/.test(newPassword)) {
      return json(
        { error: "Include at least one letter and one number." },
        400
      );
    }

    if (newPassword !== confirmPassword) {
      return json({ error: "New passwords do not match." }, 400);
    }

    if (currentPassword === newPassword) {
      return json(
        { error: "Choose a different password from your current one." },
        400
      );
    }

    await connectDB();

    const user = await User.findById(userId).select("+password");

    if (!user) {
      return json({ error: "Account not found." }, 404);
    }

    if (!user.password) {
      return json(
        { error: "Google accounts do not have a password to change." },
        400
      );
    }

    const valid = await bcrypt.compare(currentPassword, user.password);

    if (!valid) {
      return json({ error: "Current password is incorrect." }, 400);
    }

    user.password = await bcrypt.hash(newPassword, 12);
    await user.save();

    return json({ message: "Password changed successfully." }, 200);
  } catch (error) {
    console.error(
      "[auth/change-password]",
      error instanceof Error ? error.message : "Unknown error"
    );

    return json(
      { error: "Could not change your password. Please try again." },
      500
    );
  }
}
