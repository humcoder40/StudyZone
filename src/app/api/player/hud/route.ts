import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { getPlayerHud } from "@/lib/player";

export const runtime = "nodejs";

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const hud = await getPlayerHud(session.user.id);
    return NextResponse.json({ ok: true, hud });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to load HUD";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
