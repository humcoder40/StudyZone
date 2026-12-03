import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { recordSkillAnswer, readSkillSmartScore } from "@/lib/skillProgress";
import { getMasterySkillKeysForUnit } from "@/lib/path";

export const runtime = "nodejs";

const postSchema = z.object({
  unitId: z.string().min(1),
  skillKey: z.string().min(1),
  correct: z.boolean(),
});

const getSchema = z.object({
  unitId: z.string().min(1),
  skillKey: z.string().min(1),
});

export async function GET(req: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url = new URL(req.url);
    const parsed = getSchema.safeParse({
      unitId: url.searchParams.get("unitId"),
      skillKey: url.searchParams.get("skillKey"),
    });
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid query" }, { status: 400 });
    }

    const progress = await readSkillSmartScore({
      userId: session.user.id,
      unitId: parsed.data.unitId,
      skillKey: parsed.data.skillKey,
    });

    return NextResponse.json({ ok: true, ...progress });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to load progress";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });
    if (!session?.user?.id) {
      return NextResponse.json(
        { error: "Log in to save Skill score." },
        { status: 401 },
      );
    }

    const parsed = postSchema.safeParse(await req.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request", details: parsed.error.flatten() },
        { status: 400 },
      );
    }

    const skillKeysWithPractice = await getMasterySkillKeysForUnit(
      parsed.data.unitId,
    );

    const result = await recordSkillAnswer({
      userId: session.user.id,
      unitId: parsed.data.unitId,
      skillKey: parsed.data.skillKey,
      correct: parsed.data.correct,
      skillKeysWithPractice,
    });

    return NextResponse.json({ ok: true, ...result });
  } catch (e) {
    const message = e instanceof Error ? e.message : "Failed to save progress";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
