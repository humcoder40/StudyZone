import { headers } from "next/headers";
import { ShellContinueUnit } from "@/components/AppShell";
import { UnitPath } from "@/components/UnitPath";
import { auth } from "@/lib/auth";
import { getPathOverview } from "@/lib/pathOverview";
import { SMART_SCORE_TARGET } from "@/lib/smartScore";

export const dynamic = "force-dynamic";

export default async function PathHomePage() {
  const session = await auth.api.getSession({ headers: await headers() });
  const userId = session?.user?.id as string | undefined;

  let overview = null;
  try {
    overview = await getPathOverview(userId);
  } catch (e) {
    console.error("[path] getPathOverview failed", e);
  }
  if (!overview) {
    return (
      <div className="sz-surface mx-auto w-full max-w-3xl rounded-[1.5rem] p-6">
        <h1 className="font-display text-2xl font-semibold text-ink">
          Can’t reach the database
        </h1>
        <p className="mt-3 text-muted">
          Neon isn’t responding right now. Wake the project in the Neon
          console (or check your connection), then refresh this page.
        </p>
      </div>
    );
  }

  const { units, continueUnit } = overview;

  return (
    <div className="mx-auto w-full max-w-6xl">
      <ShellContinueUnit
        unit={
          continueUnit
            ? {
                number: continueUnit.number,
                title: continueUnit.title,
                progress: continueUnit.progress,
              }
            : null
        }
      />

      <header className="sz-forest flex flex-wrap items-center justify-between gap-3 overflow-hidden rounded-[1.25rem] border border-brand-ink/30 px-4 py-3.5 shadow-[var(--shadow)] sm:px-5">
        <div className="min-w-0">
          <p className="sz-eyebrow text-white/70">StudyZone path</p>
          <h1 className="mt-0.5 font-display text-2xl font-semibold leading-tight sm:text-3xl">
            Your English path
          </h1>
        </div>
        <div className="flex flex-wrap gap-2 text-[11px] font-bold uppercase tracking-wide">
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            {units.length} units
          </span>
          <span className="rounded-full bg-white/15 px-3 py-1.5">
            {overview.exerciseCount} exercises
          </span>
          <span className="rounded-full bg-accent px-3 py-1.5 text-ink">
            Goal {SMART_SCORE_TARGET}
          </span>
        </div>
      </header>

      <div className="mt-3">
        <UnitPath units={units} bookTitle={overview.bookTitle} />
      </div>
    </div>
  );
}
