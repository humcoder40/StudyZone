import Link from "next/link";
import { AuthBar } from "@/components/AuthBar";

export function PracticeShell({
  eyebrow,
  title,
  children,
  initialUser = null,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  initialUser?: { name?: string | null; email?: string | null } | null;
}) {
  return (
    <main className="mx-auto w-full max-w-3xl flex-1 px-5 py-8 sm:px-8 sm:py-12">
      <div className="mb-8 flex items-start justify-between gap-4">
        <Link
          href="/path"
          className="inline-flex text-sm font-semibold text-brand hover:underline"
        >
          ← English path
        </Link>
        <AuthBar initialUser={initialUser} />
      </div>
      <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">
        {eyebrow}
      </p>
      <h1
        className="mt-2 text-3xl text-ink sm:text-4xl"
        style={{ fontFamily: "var(--font-fraunces), serif" }}
      >
        {title}
      </h1>
      <div className="mt-8">{children}</div>
    </main>
  );
}
