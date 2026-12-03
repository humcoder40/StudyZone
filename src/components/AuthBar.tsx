"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "@/lib/auth-client";
import { LogoutIcon } from "@/components/Icons";
import { clearShellUnit } from "@/lib/shellStore";

export type InitialUser = {
  name?: string | null;
  email?: string | null;
} | null;

/**
 * Account chip for the top bar.
 * Prefers the SSR user while the client session is hydrating — never flashes “Checking…”.
 * XP / streak live next to it in the shell (see PlayerHudBar).
 */
export function AuthBar({ initialUser = null }: { initialUser?: InitialUser }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = useSession();

  const user = session?.user ?? (isPending ? initialUser : null);
  const next = encodeURIComponent(pathname || "/path");

  if (user) {
    const label = user.name || user.email || "Student";
    const initial = label.trim().charAt(0).toUpperCase() || "S";
    return (
      <div className="flex items-center gap-1.5">
        <span
          className="flex h-8 items-center gap-2 rounded-xl border border-line bg-paper py-1 pl-1 pr-1 sm:pr-2.5"
          title={label}
        >
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-accent text-[11px] font-extrabold text-ink">
            {initial}
          </span>
          <span className="hidden max-w-[9rem] truncate text-xs font-semibold text-ink sm:inline">
            {label}
          </span>
        </span>
        <button
          type="button"
          onClick={async () => {
            await signOut();
            clearShellUnit();
            router.refresh();
          }}
          // On phones, Sign out lives in the menu drawer to keep the bar roomy.
          className="hidden h-8 items-center gap-1.5 rounded-xl border border-line bg-paper px-2 text-xs font-semibold text-muted transition hover:border-bad/40 hover:text-bad sm:flex"
          aria-label="Sign out"
          title="Sign out"
        >
          <LogoutIcon size={14} />
          <span className="hidden md:inline">Sign out</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-1.5 text-sm">
      <Link
        href={`/login?next=${next}`}
        className="flex h-8 items-center rounded-xl border border-line bg-paper px-3 text-xs font-bold text-ink transition hover:border-brand/40"
      >
        Log in
      </Link>
      <Link
        href={`/signup?next=${next}`}
        className="flex h-8 items-center rounded-xl bg-brand px-3 text-xs font-bold text-white shadow-[0_2px_0_var(--brand-ink)] transition hover:brightness-110"
      >
        Sign up
      </Link>
    </div>
  );
}
