import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { setSessionCookie } from "@/lib/auth";

interface GitHubUser {
  id: number;
  login: string;
  name: string | null;
  email: string | null;
  avatar_url: string | null;
  bio: string | null;
}

interface GitHubEmail {
  email: string;
  primary: boolean;
  verified: boolean;
}

export async function GET(req: NextRequest) {
  const origin = req.nextUrl.origin;
  const code = req.nextUrl.searchParams.get("code");
  const state = req.nextUrl.searchParams.get("state");
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;

  if (!clientId || !clientSecret) {
    return NextResponse.redirect(
      new URL("/?authError=github_not_configured", origin)
    );
  }

  const cookieStore = await cookies();
  const savedState = cookieStore.get("github_oauth_state")?.value;
  cookieStore.delete("github_oauth_state");

  if (!code || !state || !savedState || state !== savedState) {
    return NextResponse.redirect(
      new URL("/?authError=github_state_invalid", origin)
    );
  }

  try {
    const tokenRes = await fetch("https://github.com/login/oauth/access_token", {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${origin}/api/auth/github/callback`,
      }),
    });

    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      return NextResponse.redirect(
        new URL("/?authError=github_token_failed", origin)
      );
    }

    const ghHeaders = {
      Authorization: `Bearer ${tokenJson.access_token}`,
      Accept: "application/vnd.github+json",
      "User-Agent": "5K-Muslim-Bootcamp",
    };

    const userRes = await fetch("https://api.github.com/user", {
      headers: ghHeaders,
    });
    if (!userRes.ok) {
      return NextResponse.redirect(
        new URL("/?authError=github_profile_failed", origin)
      );
    }
    const ghUser = (await userRes.json()) as GitHubUser;

    let email = ghUser.email;
    if (!email) {
      const emailsRes = await fetch("https://api.github.com/user/emails", {
        headers: ghHeaders,
      });
      if (emailsRes.ok) {
        const emails = (await emailsRes.json()) as GitHubEmail[];
        const primary =
          emails.find((e) => e.primary && e.verified) ??
          emails.find((e) => e.verified) ??
          emails[0];
        email = primary?.email ?? null;
      }
    }
    const resolvedEmail = (
      email || `${ghUser.login}@users.noreply.github.com`
    ).toLowerCase();
    const githubId = String(ghUser.id);

    let user = await prisma.user.findFirst({
      where: {
        OR: [{ githubId }, { email: resolvedEmail }],
      },
    });

    if (user) {
      user = await prisma.user.update({
        where: { id: user.id },
        data: {
          githubId,
          githubUsername: ghUser.login,
          avatarUrl: user.avatarUrl ?? ghUser.avatar_url,
          bio: user.bio ?? ghUser.bio,
        },
      });
    } else {
      const baseUsername = ghUser.login
        .toLowerCase()
        .replace(/[^a-z0-9_-]/g, "")
        .slice(0, 24) || "builder";
      const existingUsername = await prisma.user.findUnique({
        where: { username: baseUsername },
        select: { id: true },
      });
      const uniqueUsername = existingUsername
        ? `${baseUsername}-${ghUser.id.toString().slice(-4)}`
        : baseUsername;

      const defaultTrack = await prisma.track.findFirst({
        where: { isDefault: true },
        select: { id: true },
      });

      user = await prisma.user.create({
        data: {
          email: resolvedEmail,
          username: uniqueUsername,
          name: ghUser.name || ghUser.login,
          githubId,
          githubUsername: ghUser.login,
          avatarUrl: ghUser.avatar_url,
          bio: ghUser.bio,
          activeTrackId: defaultTrack?.id ?? null,
          streak: {
            create: {
              currentStreak: 1,
              longestStreak: 1,
              freezesRemaining: 2,
              lastActiveDate: new Date(),
              activityDates: [new Date().toISOString().slice(0, 10)],
            },
          },
        },
      });
    }

    await setSessionCookie(user.id);
    return NextResponse.redirect(new URL("/", origin));
  } catch (err) {
    console.error("GitHub OAuth callback error:", err);
    return NextResponse.redirect(
      new URL("/?authError=github_oauth_error", origin)
    );
  }
}
