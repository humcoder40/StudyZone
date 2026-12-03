"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

/** Full-bleed unit atmosphere — cartoon scene art per chapter. */
export function UnitScene({
  unitNumber,
  title,
}: {
  unitNumber: number;
  title: string;
}) {
  const reduce = useReducedMotion();
  const scene = sceneFor(unitNumber);

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="relative overflow-hidden rounded-[1.5rem] border border-brand-ink/20 shadow-[var(--shadow)]"
    >
      <div
        className="absolute inset-0"
        style={{ background: scene.bg }}
        aria-hidden
      />
      <div className="relative grid gap-4 p-5 sm:grid-cols-[1.05fr_0.95fr] sm:items-center sm:p-6">
        <div className="flex flex-col justify-end">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/75">
            Unit {unitNumber} · scene
          </p>
          <h2
            className="mt-2 max-w-md text-2xl leading-tight text-white sm:text-3xl"
            style={{ fontFamily: "var(--font-fraunces), serif" }}
          >
            {scene.headline}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-white/85">
            {scene.blurb}
          </p>
          <p className="mt-4 text-[11px] font-medium text-white/60">{title}</p>
        </div>
        <div className="relative mx-auto aspect-[4/3] w-full max-w-sm overflow-hidden rounded-[1.35rem] border border-white/25 bg-black/25 shadow-[0_16px_48px_rgba(0,0,0,0.35)] ring-1 ring-black/10">
          <Image
            src={scene.image}
            alt={scene.alt}
            fill
            className="object-cover object-center"
            sizes="(max-width: 640px) 90vw, 380px"
            priority={unitNumber === 1}
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/10"
            aria-hidden
          />
        </div>
      </div>
    </motion.section>
  );
}

type Scene = {
  bg: string;
  headline: string;
  blurb: string;
  image: string;
  alt: string;
};

function sceneFor(n: number): Scene {
  const base = `/unit-scenes/unit-${n}-scene.jpg`;
  switch (n) {
    case 1:
      return {
        bg: "linear-gradient(135deg,#0f3d2e 0%,#1a6b4c 55%,#c9a227 140%)",
        headline: "Justice that lifts the weak",
        blurb:
          "Women, orphans, and slaves — see how the chapter’s reforms redraw a tribal society.",
        image: base,
        alt: "Cartoon scales of justice and helping hands for social reforms",
      };
    case 2:
      return {
        bg: "linear-gradient(135deg,#0b3d2c 0%,#166534 40%,#f59e0b 120%)",
        headline: "Flag like a beacon",
        blurb:
          "Patriotism in images: north peaks, rivers, deserts — and a call to work, learn, unite.",
        image: base,
        alt: "Cartoon Pakistan flag glowing like a beacon over mountains",
      };
    case 3:
      return {
        bg: "linear-gradient(135deg,#0f172a 0%,#1e3a5f 50%,#0ea5e9 130%)",
        headline: "English in the digital world",
        blurb:
          "Hashtags, code-switching, emojis — language reshaped by global screens.",
        image: base,
        alt: "Cartoon phone and globe with chat bubbles for digital English",
      };
    case 4:
      return {
        bg: "linear-gradient(135deg,#0c4a6e 0%,#0369a1 45%,#f97316 125%)",
        headline: "Act now for tomorrow",
        blurb:
          "Emissions, glaciers, Paris Agreement — climate action as a global conversation.",
        image: base,
        alt: "Cartoon Earth with wind turbines and melting ice for climate action",
      };
    case 5:
      return {
        bg: "linear-gradient(135deg,#1e1b4b 0%,#4c1d95 50%,#f59e0b 130%)",
        headline: "Gold given away",
        blurb:
          "The Happy Prince and the Swallow — beauty emptied for compassion.",
        image: base,
        alt: "Cartoon golden Happy Prince statue with a swallow",
      };
    case 6:
      return {
        bg: "linear-gradient(135deg,#450a0a 0%,#9f1239 50%,#f43f5e 120%)",
        headline: "Break the chain",
        blurb:
          "Peer pressure, harm, rehab — prevention is a family and school job.",
        image: base,
        alt: "Cartoon broken chain and shield for drug-abuse awareness",
      };
    case 7:
      return {
        bg: "linear-gradient(135deg,#0f172a 0%,#1e293b 40%,#64748b 120%)",
        headline: "Unfathomable sea of years",
        blurb:
          "Shelley’s Time — shoreless flood, brackish tears, relentless howl.",
        image: base,
        alt: "Cartoon stormy sea with hourglass for the poem Time",
      };
    case 8:
      return {
        bg: "linear-gradient(135deg,#14532d 0%,#166534 40%,#86efac 120%)",
        headline: "Greenery all around",
        blurb:
          "Vehicle smoke vs trees, cloth bags, solar — a pollution-free Pakistan.",
        image: base,
        alt: "Cartoon green city with trees and solar panels",
      };
    case 9:
      return {
        bg: "linear-gradient(135deg,#422006 0%,#854d0e 45%,#facc15 125%)",
        headline: "Two roads in a yellow wood",
        blurb:
          "Frost’s fork — less traveled, a sigh ages hence, choices that shape a life.",
        image: base,
        alt: "Cartoon yellow forest path splitting into two roads",
      };
    case 10:
    default:
      return {
        bg: "linear-gradient(135deg,#1c1917 0%,#44403c 45%,#d6d3d1 125%)",
        headline: "Three questions · one now",
        blurb:
          "King, hermit, wounded enemy — the right time is now; the right deed is good.",
        image: `/unit-scenes/unit-10-scene.jpg`,
        alt: "Cartoon hermit garden and three glowing questions",
      };
  }
}
