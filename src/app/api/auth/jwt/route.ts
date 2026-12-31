import { headers } from "next/headers";
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { getAuth } from "@/lib/auth";

export async function GET() {
  try {
    const auth = getAuth();
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session?.user) {
      return NextResponse.json(
        { success: false, message: "Not authenticated." },
        { status: 401 }
      );
    }

    const secret = process.env.JWT_SECRET || process.env.BETTER_AUTH_SECRET;
    if (!secret) {
      return NextResponse.json(
        { success: false, message: "JWT secret is not configured." },
        { status: 500 }
      );
    }

    const token = jwt.sign(
      {
        sub: session.user.id,
        email: session.user.email,
        name: session.user.name,
        image: session.user.image || "",
      },
      secret,
      { expiresIn: "1h" }
    );

    return NextResponse.json({ success: true, token });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        message: error instanceof Error ? error.message : "Failed to issue token.",
      },
      { status: 500 }
    );
  }
}
