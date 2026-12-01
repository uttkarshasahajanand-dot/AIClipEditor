
import { NextRequest, NextResponse } from "next/server";
import { AUTH_COOKIE } from "@/lib/server/auth-cookie";
import { connectDB } from "@/lib/server/db";
import { verifyAuthToken } from "@/lib/server/jwt";
import { SAFE_USER_FIELDS, toSafeUser } from "@/lib/server/safe-user";
import { User } from "@/models/User";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    // Get the authentication cookie
    const token = request.cookies.get(AUTH_COOKIE)?.value;

    // Verify the user's session
    const userId = await verifyAuthToken(token);

    if (!userId) {
      return NextResponse.json(
        { user: null },
        { status: 401 }
      );
    }

    // Connect to MongoDB
    await connectDB();

    // Find the logged-in user
    const user = await User.findById(userId)
      .select(SAFE_USER_FIELDS)
      .lean();

    if (!user) {
      return NextResponse.json(
        { user: null },
        { status: 401 }
      );
    }

    // Return profile information
    return NextResponse.json({ user: toSafeUser(user) });
  } catch (error) {
    console.error(
      "[auth/me]",
      error instanceof Error ? error.message : "Unknown error"
    );

    return NextResponse.json(
      { error: "Could not verify your session." },
      { status: 500 }
    );
  }
}
