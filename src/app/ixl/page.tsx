import Link from "next/link";
import { getIxlUnitsForBook } from "@/lib/ixl";

export const dynamic = "force-dynamic";

export default async function IxlBookHomePage() {
  const data = await getIxlUnitsForBook();
  if (!data) {
    return (
      <main className="mx-auto w-full max-w-3xl px-5 py-12">
        <h1 className="text-2xl font-semibold text-ink">Book not found</h1>
        <p className="mt-3 text-muted">
          Please seed the English book content first.
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <h1
        className="text-4xl font-semibold text-ink sm:text-5xl"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        IXL-style Skill Plan
      </h1>
      <p className="mt-3 text-muted">
        {data.book.title} · choose a unit, then Learn and Practice.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {data.units.map((u) => (
          <Link
            key={u.id}
            href={`/ixl/${u.number}`}
            className="group rounded-3xl border border-line bg-card p-5 shadow-[var(--shadow)] backdrop-blur-md transition hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Unit
                </p>
                <p className="text-2xl font-bold text-ink">{u.number}</p>
              </div>
              <p className="text-sm font-semibold text-brand group-hover:text-ink">
                Open →
              </p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-ink">
              {u.title}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}

