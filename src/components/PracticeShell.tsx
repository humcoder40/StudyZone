import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Page frame for practice screens. The app chrome (sidebar, top bar, XP HUD)
 * comes from AppShell in the root layout — this only lays out the content.
 */
export function PracticeShell({
  eyebrow,
  title,
  backHref,
  backLabel,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Optional "Learn" link shown beside the title. */
  backHref?: string;
  backLabel?: string;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-3xl">
      <header className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="sz-eyebrow text-brand">{eyebrow}</p>
          <h1 className="mt-1 font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            {title}
          </h1>
        </div>
        {backHref ? (
          <ol className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide">
            <li className="rounded-full border border-line bg-paper px-3 py-1.5 text-muted">
              <Link href={backHref} className="hover:text-brand">
                {backLabel ?? "1 · Learn"}
              </Link>
            </li>
            <li aria-hidden className="h-0.5 w-4 rounded-full bg-line" />
            <li className="rounded-full bg-brand px-3 py-1.5 text-white">
              2 · Practise
            </li>
          </ol>
        ) : null}
      </header>
      <div className="mt-5">{children}</div>
    </div>
  );
}
