import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const user = await getSessionUser();
    if (!user) {
      return NextResponse.json({ error: "Authentication required." }, { status: 401 });
    }

    const body = await req.json();
    const trackId = String(body.trackId ?? "");

    const track = await prisma.track.findUnique({ where: { id: trackId } });
    if (!track) {
      return NextResponse.json({ error: "Track not found." }, { status: 404 });
    }

    await prisma.user.update({
      where: { id: user.id },
      data: { activeTrackId: track.id },
    });

    return NextResponse.json({ activeTrackId: track.id });
  } catch (err) {
    console.error("Track select error:", err);
    return NextResponse.json({ error: "Failed to switch track." }, { status: 500 });
  }
}

