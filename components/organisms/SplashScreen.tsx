"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useDialog } from "@/hooks/useDialog";

/*
  Welcome intro — "Break the seal".

  Act 0  The crest: a gold ring draws itself, the OVOW badge opens through an
         iris and the name spells out beneath it.
  Act 1  The crest rises and docks at the top; a lamp catches and flickers on
         over a dum matka sealed with atta.
  Act 2  The visitor taps the pot (or it opens itself): the seal cracks in gold,
         the lid lifts off and the biryani glows inside - "Khana taiyaar hai."
  Exit   The camera dives into the pot and the site appears out of it.

  Runs once per browser session (sessionStorage "ovow_splash_seen").
  All motion lives in globals.css (.intro-*) and is driven by state classes on
  the root, so it stays light on phones and is calm for reduced motion.
*/

type Phase = "crest" | "lit" | "ready" | "open" | "leave";
const ORDER: Phase[] = ["crest", "lit", "ready", "open", "leave"];

const CREST_MS = 2600; // how long the crest holds before the lamp catches
const LIGHT_MS = 2400; // flicker → room fully lit
const AUTO_OPEN_MS = 6000; // if nobody taps, the pot opens itself
const HARD_STOP_MS = 24000; // never trap anyone behind the intro

const WORDMARK = "OVOW FOODS";

// Embers drifting up off the lid — fixed values so server and client agree
const EMBERS = [
  { x: 38, y: 40, t: 4.6, d: 0.0, dx: -14 },
  { x: 44, y: 36, t: 5.4, d: 1.3, dx: 10 },
  { x: 49, y: 33, t: 4.2, d: 0.6, dx: -6 },
  { x: 53, y: 35, t: 6.0, d: 2.1, dx: 16 },
  { x: 58, y: 38, t: 4.9, d: 0.9, dx: -10 },
  { x: 63, y: 42, t: 5.6, d: 2.8, dx: 8 },
  { x: 41, y: 45, t: 6.4, d: 3.4, dx: 12 },
  { x: 60, y: 46, t: 4.4, d: 1.8, dx: -16 },
  { x: 47, y: 41, t: 5.1, d: 3.9, dx: 6 },
  { x: 55, y: 30, t: 6.8, d: 0.3, dx: -8 },
];

// Steam escaping from the broken seal, all the way round the rim (x/y in % of the photo)
const STEAM = [
  { x: 50, y: 22, d: 0.2, dx: -10, s: 1.2 },
  { x: 33, y: 30, d: 0.3, dx: -50, s: 1 },
  { x: 67, y: 30, d: 0.35, dx: 44, s: 1 },
  { x: 41, y: 24, d: 0.55, dx: -28, s: 1.1 },
  { x: 59, y: 25, d: 0.6, dx: 30, s: 1.15 },
  { x: 27, y: 40, d: 0.8, dx: -60, s: 0.9 },
  { x: 73, y: 40, d: 0.85, dx: 62, s: 0.9 },
  { x: 50, y: 30, d: 1.05, dx: 14, s: 1.5 },
];

// The crest greets you by the hour in Ahmedabad (the kitchen is open till 4 am)
function greeting(): string {
  let h = new Date().getHours();
  try {
    h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hourCycle: "h23", timeZone: "Asia/Kolkata" }).format(new Date()));
  } catch {}
  if (h < 4) return "Late-night craving? We’re open till 4";
  if (h < 12) return "Suprabhat, Ahmedabad";
  if (h < 16) return "Namaste, Ahmedabad";
  if (h < 20) return "Shubh sandhya, Ahmedabad";
  return "Dinner time, Ahmedabad";
}

const v = (name: string, value: string | number) => ({ [name]: value }) as React.CSSProperties;

export function SplashScreen() {
  const [show, setShow] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [phase, setPhase] = useState<Phase>("crest");
  const timers = useRef<number[]>([]);
  const phaseRef = useRef<Phase>("crest");
  phaseRef.current = phase;
  const photoReady = useRef(false);
  const crestDone = useRef(false);

  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const finish = useCallback(() => {
    try { sessionStorage.setItem("ovow_splash_seen", "true"); } catch {}
    const cover = document.getElementById("splash-cover");
    if (cover) cover.style.display = "none";
    document.body.style.overflow = "";
    setShow(false);
  }, []);

  const leave = useCallback(() => {
    if (phaseRef.current === "leave") return;
    setPhase("leave");
    // Drop the pre-hydration cover now so the wipe reveals the page beneath
    const cover = document.getElementById("splash-cover");
    if (cover) cover.style.display = "none";
    later(finish, reduced() ? 450 : 1500);
  }, [finish]);

  const open = useCallback(() => {
    const p = phaseRef.current;
    if (p === "open" || p === "leave") return;
    setPhase("open");
    later(leave, reduced() ? 1200 : 2700);
  }, [leave]);

  // Light the lamp only once the crest has had its moment AND the photo is in
  const lightUp = useCallback(() => {
    if (!photoReady.current || !crestDone.current || phaseRef.current !== "crest") return;
    setPhase("lit");
    const lightMs = reduced() ? 600 : LIGHT_MS;
    later(() => setPhase((p) => (p === "lit" ? "ready" : p)), lightMs);
    later(() => { if (phaseRef.current === "ready") open(); }, lightMs + AUTO_OPEN_MS);
  }, [open]);

  const onPhoto = useCallback(() => {
    photoReady.current = true;
    lightUp();
  }, [lightUp]);

  // Returning visitor this session: hide before first paint
  useLayoutEffect(() => {
    let seen = false;
    try { seen = !!sessionStorage.getItem("ovow_splash_seen"); } catch {}
    if (seen) {
      const cover = document.getElementById("splash-cover");
      if (cover) cover.style.display = "none";
      setShow(false);
      return;
    }
    document.body.style.overflow = "hidden";
  }, []);

  useEffect(() => {
    setMounted(true);
    const t = timers.current;
    return () => t.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    if (!mounted || !show) return;
    later(() => { crestDone.current = true; lightUp(); }, reduced() ? 1200 : CREST_MS);
    later(() => { photoReady.current = true; lightUp(); }, 5000); // slow network: go anyway
    later(leave, HARD_STOP_MS);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted]);

  // A little parallax: the lamp and the pot follow the pointer (mouse only)
  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    el.style.setProperty("--mx", ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3));
    el.style.setProperty("--my", ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3));
  };

  const dialogRef = useDialog<HTMLDivElement>(mounted && show, leave);

  if (!mounted || !show) return null;

  const at = ORDER.indexOf(phase);
  const opened = at >= 3;
  const cls = [
    "intro-root",
    at >= 1 && "is-lit",
    at >= 2 && "is-ready",
    opened && "is-open",
    at >= 4 && "is-leave",
  ].filter(Boolean).join(" ");

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to OVOW FOODS"
      tabIndex={-1}
      onPointerMove={onMove}
      className={`${cls} fixed inset-0 z-[9999] overflow-hidden bg-[#070D0A] text-white outline-none`}
    >
      <h2 tabIndex={-1} data-autofocus className="sr-only">Welcome to OVOW FOODS</h2>

      <div className="intro-inner absolute inset-0">
        {/* Lamplight falling from above */}
        <div aria-hidden="true" className="intro-cone" />

        {/* ── The pot ─────────────────────────────────────────── */}
        <div className="intro-stage">
          <div className="intro-pot">
            <div aria-hidden="true" className="intro-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/dum-biryani-poster.jpg"
                alt=""
                draggable={false}
                onLoad={onPhoto}
                ref={(el) => { if (el?.complete && el.naturalWidth) onPhoto(); }}
              />
            </div>

            {/* What's under the lid: clay rim, dark depth, biryani catching the light */}
            <div aria-hidden="true" className="intro-mouth">
              <div className="intro-mouth-food" />
            </div>

            <div aria-hidden="true" className="intro-glow" />

            {/* The lid with its atta ring: a copy of the photo cut to the lid, so it can lift off */}
            <div aria-hidden="true" className="intro-lid">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/dum-biryani-poster.jpg" alt="" draggable={false} />
            </div>

            {/* The atta seal: a dotted guide that splits into a gold crack */}
            <svg aria-hidden="true" viewBox="0 0 1280 720" className="intro-ring" preserveAspectRatio="xMidYMid meet">
              <ellipse className="intro-ring-pulse" cx="644" cy="340" rx="338" ry="196" />
              <ellipse className="intro-ring-dots" cx="644" cy="340" rx="338" ry="196" />
              <ellipse className="intro-ring-crack" cx="644" cy="340" rx="338" ry="196" pathLength={1} />
            </svg>
          </div>

          {EMBERS.map((e, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="intro-ember"
              style={{ left: `${e.x}%`, top: `${e.y}%`, ...v("--t", `${e.t}s`), ...v("--d", `${e.d}s`), ...v("--dx", `${e.dx}px`) }}
            />
          ))}

          <div aria-hidden="true" className="intro-beam" />
          <div aria-hidden="true" className="intro-flare" />
          {STEAM.map((s, i) => (
            <span
              key={i}
              aria-hidden="true"
              className="intro-steam"
              style={{ left: `${s.x}%`, top: `${s.y}%`, ...v("--d", `${s.d}s`), ...v("--dx", `${s.dx}px`), ...v("--s", s.s) }}
            />
          ))}

          <button
            type="button"
            onClick={open}
            disabled={at < 1 || opened}
            aria-label="Break the seal and enter OVOW FOODS"
            className="intro-hit"
          />
        </div>

        {/* ── The crest: centre stage first, then docks at the top ── */}
        <div aria-hidden="true" className="intro-crest">
          <div className="intro-crest-glow" />
          <svg viewBox="0 0 200 200" className="intro-crest-rings">
            <circle className="intro-crest-ring" cx="100" cy="100" r="97" pathLength={1} />
            <circle className="intro-crest-ticks" cx="100" cy="100" r="91" />
          </svg>
          <div className="intro-crest-badge">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo/ovow-foods-logo.png" alt="" draggable={false} />
          </div>
        </div>

        <div aria-hidden="true" className="intro-wordmark">
          <p className="font-serif text-[22px] tracking-[0.34em] text-[#F4EFE3] md:text-[26px]">
            {WORDMARK.split("").map((ch, i) => (
              <span key={i} className="intro-char" style={v("--i", i)}>{ch === " " ? " " : ch}</span>
            ))}
          </p>
          <span className="intro-rule" />
          <p className="intro-tag text-[10px] font-semibold uppercase tracking-[0.32em] text-[#C9A24A] md:text-[11px]">
            {greeting()}
          </p>
        </div>

        {/* ── Words ───────────────────────────────────────────── */}
        <div className="intro-copy pointer-events-none absolute inset-x-0 top-0 z-[4] px-6 pt-[max(100px,13vh)] text-center lg:inset-y-0 lg:flex lg:flex-col lg:justify-center lg:px-0 lg:pt-0 lg:text-left">
          <div className="lg:ml-[max(56px,calc((100vw-1180px)/2))] lg:max-w-[34rem]">
            <p className="intro-fade intro-fade--lit font-sans text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C9A24A] md:text-[11px]" style={v("--d", "0.5s")}>
              <span className="lg:hidden">The house signature</span>
              <span className="hidden lg:inline-flex lg:items-center lg:gap-3"><span className="h-px w-10 bg-[#C9A24A]" />The house signature · Dum Matka</span>
            </p>

            <div className="intro-heads mt-4 font-serif text-[12.5vw] font-normal leading-[0.98] tracking-[-0.02em] sm:text-6xl lg:text-[4rem] xl:text-[4.25rem]">
              <p className="intro-head intro-a" aria-hidden={opened}>
                <span className="intro-line"><span style={v("--d", "0.6s")}>Something slow</span></span>
                <span className="intro-line"><span className="italic text-[#E9D9AE]" style={v("--d", "0.75s")}>is on the fire.</span></span>
              </p>
              <p className="intro-head intro-b" aria-hidden={!opened} aria-live="polite">
                <span className="intro-line"><span style={v("--d", "0s")}>Khana</span></span>
                <span className="intro-line"><span className="italic text-[#E9D9AE]" style={v("--d", "0.12s")}>taiyaar hai.</span></span>
              </p>
            </div>

            <div className="intro-subs mt-5 text-[15px] leading-relaxed text-white/75 md:text-base">
              <p className="intro-sub intro-sub-a intro-fade intro-fade--lit mx-auto max-w-[20rem] lg:mx-0 lg:max-w-sm" style={v("--d", "1.15s")}>
                Every matka is sealed with atta and left on dum. Nothing rushed, nothing from a packet.
              </p>
              <p className="intro-sub intro-sub-b mx-auto max-w-[20rem] lg:mx-0 lg:max-w-sm">
                Fresh off the dum, just for you. Come on in.
              </p>
            </div>

            <p className="intro-prompt intro-fade intro-fade--ready mt-10 hidden items-center gap-3 text-[12px] font-semibold uppercase tracking-[0.22em] text-[#E9D9AE] lg:flex">
              <span aria-hidden="true" className="intro-prompt-dot" />
              Click the matka to break the seal
            </p>
          </div>
        </div>

        <p className="intro-prompt intro-fade intro-fade--ready pointer-events-none absolute inset-x-0 bottom-[calc(30px+env(safe-area-inset-bottom))] z-[4] flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E9D9AE] lg:hidden">
          <span aria-hidden="true" className="intro-prompt-dot" />
          Tap the matka to break the seal
        </p>

        <p aria-hidden="true" className="intro-fade intro-fade--ready pointer-events-none absolute bottom-8 left-[max(56px,calc((100vw-1180px)/2))] z-[4] hidden font-serif text-sm text-white/55 lg:block">
          <span className="italic text-[#C9A24A]">Fig. 1</span>&nbsp; Dum matka, sealed with atta
        </p>
      </div>

      {/* Film grain + the quiet countdown before the pot opens itself */}
      <div aria-hidden="true" className="intro-noise" />
      <div aria-hidden="true" className="intro-timer" style={v("--auto", `${AUTO_OPEN_MS}ms`)} />

      <button
        type="button"
        onClick={leave}
        className="intro-skip absolute right-3 top-[calc(12px+env(safe-area-inset-top))] z-[7] min-h-[44px] rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70 transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E9D9AE] md:right-8 md:top-7"
      >
        Skip intro
      </button>
    </div>
  );
}
