"use client";

import { useSyncExternalStore } from "react";

/**
 * Tiny localStorage-backed store for shell UI state (sidebar collapse,
 * last unit the student opened). Safe on the server: snapshots are null.
 */

export const SIDEBAR_COLLAPSED_KEY = "studyzone:sidebar-collapsed";
export const LAST_UNIT_KEY = "studyzone:last-unit";

const CHANGE_EVENT = "studyzone:shell-store";

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

export function getStored(key: string): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function setStored(key: string, value: string | null) {
  if (typeof window === "undefined") return;
  try {
    if (getStored(key) === value) return;
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch {
    // Private mode / storage disabled — shell still works, just not persisted.
    return;
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

export function useStored(key: string): string | null {
  return useSyncExternalStore(
    subscribe,
    () => getStored(key),
    () => null,
  );
}

/** Unit shown on the sidebar "Continue" card. */
export type ShellUnit = {
  number: number;
  title: string;
  /** 0–100, when known */
  progress?: number;
};

export function parseShellUnit(raw: string | null): ShellUnit | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<ShellUnit>;
    if (typeof v.number !== "number" || typeof v.title !== "string") return null;
    return {
      number: v.number,
      title: v.title,
      progress: typeof v.progress === "number" ? v.progress : undefined,
    };
  } catch {
    return null;
  }
}

export function clearShellUnit() {
  setStored(LAST_UNIT_KEY, null);
}
