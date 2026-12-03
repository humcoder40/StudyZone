"use client";

import { useRef, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { ParentIcon, StudentIcon, TeacherIcon } from "@/components/Icons";

export type Role = "student" | "parent" | "teacher";

const ROLES: {
  id: Role;
  label: string;
  Icon: typeof StudentIcon;
  /** Only live roles can sign in / sign up. */
  live: boolean;
  soonTitle: string;
  soonBody: string;
}[] = [
  {
    id: "student",
    label: "Student",
    Icon: StudentIcon,
    live: true,
    soonTitle: "",
    soonBody: "",
  },
  {
    id: "parent",
    label: "Parent",
    Icon: ParentIcon,
    live: false,
    soonTitle: "Parent accounts are coming soon",
    soonBody:
      "You will be able to follow your child’s Skill scores, streaks and the exercises they find hard.",
  },
  {
    id: "teacher",
    label: "Teacher",
    Icon: TeacherIcon,
    live: false,
    soonTitle: "Teacher accounts are coming soon",
    soonBody:
      "You will be able to set units for your class and see who needs help before the exam.",
  },
];

export function isLiveRole(role: Role) {
  return ROLES.find((r) => r.id === role)?.live ?? false;
}

/** Student | Parent | Teacher. Purely UI — the role is never sent to auth. */
export function RolePicker({
  value,
  onChange,
}: {
  value: Role;
  onChange: (role: Role) => void;
}) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    const idx = ROLES.findIndex((r) => r.id === value);
    let next = idx;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % ROLES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (idx - 1 + ROLES.length) % ROLES.length;
    else return;
    e.preventDefault();
    onChange(ROLES[next]!.id);
    refs.current[next]?.focus();
  }

  return (
    <div
      role="radiogroup"
      aria-label="I am a"
      onKeyDown={onKeyDown}
      className="grid grid-cols-3 gap-1.5 rounded-2xl bg-bg-deep/80 p-1.5"
    >
      {ROLES.map(({ id, label, Icon, live }, i) => {
        const selected = value === id;
        return (
          <button
            key={id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={selected}
            tabIndex={selected ? 0 : -1}
            onClick={() => onChange(id)}
            className={`relative flex flex-col items-center gap-1 rounded-xl px-2 py-2.5 text-xs font-bold transition-colors ${
              selected ? "text-brand-ink" : "text-muted hover:text-ink"
            }`}
          >
            {selected ? (
              <motion.span
                layoutId="role-pill"
                className="absolute inset-0 rounded-xl bg-paper shadow-[0_3px_0_rgba(21,36,28,0.14)] ring-1 ring-brand/30"
                transition={{ type: "spring", stiffness: 500, damping: 36 }}
              />
            ) : null}
            <span className={`relative z-10 ${selected ? "text-brand" : ""}`}>
              <Icon size={20} />
            </span>
            <span className="relative z-10">{label}</span>
            {!live ? (
              <span className="absolute -top-1.5 right-1 z-20 rounded-full bg-accent px-1.5 py-0.5 text-[8px] font-extrabold uppercase tracking-wide text-ink shadow-[0_1px_0_var(--accent-deep)]">
                Soon
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/** Shown instead of the form when Parent / Teacher is selected. */
export function RoleComingSoon({
  role,
  onUseStudent,
}: {
  role: Role;
  onUseStudent: () => void;
}) {
  const def = ROLES.find((r) => r.id === role);
  if (!def || def.live) return null;
  const { Icon } = def;

  return (
    <div
      role="status"
      className="rounded-2xl border border-accent/50 bg-accent-soft/70 p-4 text-center"
    >
      <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-ink shadow-[0_3px_0_var(--accent-deep)]">
        <Icon size={24} />
      </span>
      <p className="mt-3 font-display text-xl font-semibold text-ink">
        {def.soonTitle}
      </p>
      <p className="mx-auto mt-1.5 max-w-xs text-sm leading-relaxed text-ink/80">
        {def.soonBody}
      </p>
      <p className="mt-3 text-xs font-semibold text-muted">
        Right now only student accounts can sign in.
      </p>
      <button
        type="button"
        onClick={onUseStudent}
        className="sz-btn sz-btn-primary mt-3 w-full"
      >
        Continue as a student
      </button>
    </div>
  );
}
