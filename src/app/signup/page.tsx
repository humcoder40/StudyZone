"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FormEvent, Suspense, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AuthShell } from "@/components/AuthShell";
import {
  RoleComingSoon,
  RolePicker,
  isLiveRole,
  type Role,
} from "@/components/RolePicker";
import { signUp } from "@/lib/auth-client";

function safeNext(raw: string | null): string {
  if (!raw || !raw.startsWith("/") || raw.startsWith("//")) return "/path";
  return raw;
}

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const next = safeNext(searchParams.get("next"));
  const [role, setRole] = useState<Role>("student");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    // Parent / Teacher are not available yet — only students reach auth.
    // The role is never sent: new accounts default to STUDENT on the server.
    if (!isLiveRole(role)) return;
    setLoading(true);
    setError(null);
    const { error: err } = await signUp.email({
      name: name.trim(),
      email: email.trim(),
      password,
    });
    setLoading(false);
    if (err) {
      setError(err.message || "Could not create account");
      return;
    }
    router.push(next);
    router.refresh();
  }

  return (
    <>
      <p className="sz-eyebrow text-brand">Sign up · free</p>
      <h1 className="mt-1 font-display text-3xl font-semibold leading-tight text-ink">
        Create your account
      </h1>
      <p className="mt-1.5 text-sm text-muted">
        Save your Skill score, XP, streaks and unit progress.
      </p>

      <p className="sz-eyebrow mb-1.5 mt-5 text-muted">I am a</p>
      <RolePicker value={role} onChange={setRole} />

      <AnimatePresence mode="wait" initial={false}>
        {isLiveRole(role) ? (
          <motion.form
            key="student-form"
            onSubmit={onSubmit}
            className="mt-5 grid gap-3.5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <label className="grid gap-1.5 text-sm">
              <span className="font-semibold text-ink">Name</span>
              <input
                type="text"
                required
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="sz-input"
              />
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="font-semibold text-ink">Email</span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="sz-input"
              />
            </label>
            <label className="grid gap-1.5 text-sm">
              <span className="font-semibold text-ink">Password</span>
              <input
                type="password"
                required
                minLength={8}
                autoComplete="new-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="sz-input"
              />
              <span className="text-xs text-muted">At least 8 characters.</span>
            </label>
            {error ? (
              <motion.p
                role="alert"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: [0, -6, 6, -3, 0] }}
                transition={{ duration: 0.35 }}
                className="rounded-xl border border-bad/25 bg-bad-soft px-3.5 py-2.5 text-sm font-medium text-bad"
              >
                {error}
              </motion.p>
            ) : null}
            <button
              type="submit"
              disabled={loading}
              className="sz-btn sz-btn-primary mt-1 w-full py-3"
            >
              {loading ? "Creating…" : "Sign up as student"}
            </button>
          </motion.form>
        ) : (
          <motion.div
            key={role}
            className="mt-5"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            <RoleComingSoon role={role} onUseStudent={() => setRole("student")} />
          </motion.div>
        )}
      </AnimatePresence>

      <p className="mt-5 text-center text-sm text-muted">
        Already have an account?{" "}
        <Link
          href={`/login?next=${encodeURIComponent(next)}`}
          className="font-bold text-brand hover:underline"
        >
          Log in
        </Link>
      </p>
    </>
  );
}

export default function SignupPage() {
  return (
    <AuthShell>
      <Suspense fallback={<p className="text-sm text-muted">Loading…</p>}>
        <SignupForm />
      </Suspense>
    </AuthShell>
  );
}
