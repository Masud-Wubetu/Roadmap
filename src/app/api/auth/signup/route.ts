import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const name = String(body.name ?? "").trim();
    const username = String(body.username ?? "")
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, "");
    const password = String(body.password ?? "");
    const githubUsername = body.githubUsername
      ? String(body.githubUsername).trim()
      : null;

    if (!email || !name || !username || password.length < 6) {
      return NextResponse.json(
        {
          error:
            "Email, name, alphanumeric username, and password (6+ chars) are required.",
        },
        { status: 400 }
      );
    }

    const existing = await prisma.user.findFirst({
      where: { OR: [{ email }, { username }] },
    });
    if (existing) {
      return NextResponse.json(
        { error: "Email or username is already taken." },
        { status: 409 }
      );
    }

    const defaultTrack = await prisma.track.findFirst({
      where: { isDefault: true },
    });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        name,
        username,
        passwordHash,
        githubUsername,
        activeTrackId: defaultTrack?.id ?? null,
        streak: {
          create: {
            currentStreak: 0,
            longestStreak: 0,
            freezesRemaining: 2,
          },
        },
      },
    });

    await setSessionCookie(user.id);

    return NextResponse.json(
      {
        user: {
          id: user.id,
          email: user.email,
          username: user.username,
          name: user.name,
          githubUsername: user.githubUsername,
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Signup error:", err);
    return NextResponse.json({ error: "Signup failed." }, { status: 500 });
  }
}

