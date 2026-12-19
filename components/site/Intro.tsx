"use client";

import { useEffect, useRef } from "react";
import { INTRO_KEY } from "@/lib/storage-keys";

/** Length of the exit animation in globals.css (.intro.is-go). */
const EXIT_MS = 1500;

type AudioWindow = Window & { webkitAudioContext?: typeof AudioContext };

/**
 * A racing-engine fly-by, synthesised with Web Audio: no audio file to load or license.
 * Must be called from a tap or click, because browsers block sound until then.
 */
function playFlyBy() {
  const Ctx = window.AudioContext ?? (window as AudioWindow).webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const t = ctx.currentTime + 0.02;
  const pass = t + 0.8; // the moment the car is level with the listener
  const end = t + 3.4; // the tail carries on as the site opens

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.0001, t);
  master.gain.exponentialRampToValueAtTime(0.9, pass);
  master.gain.exponentialRampToValueAtTime(0.32, pass + 0.9);
  master.gain.exponentialRampToValueAtTime(0.0001, end);

  const pan = ctx.createStereoPanner();
  pan.pan.setValueAtTime(-0.85, t);
  pan.pan.linearRampToValueAtTime(0.9, pass + 0.7);
  // The limiter keeps the louder peak from distorting on small speakers.
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -8;
  limiter.knee.value = 6;
  limiter.ratio.value = 12;
  limiter.attack.value = 0.003;
  limiter.release.value = 0.2;
  master.connect(pan).connect(limiter).connect(ctx.destination);

  // Soft clipping gives the oscillators an engine's rasp.
  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    curve[i] = Math.tanh(3.2 * x);
  }
  shaper.curve = curve;

  const tone = ctx.createBiquadFilter();
  tone.type = "lowpass";
  tone.Q.value = 2.5;
  tone.frequency.setValueAtTime(900, t);
  tone.frequency.exponentialRampToValueAtTime(5200, pass);
  tone.frequency.exponentialRampToValueAtTime(700, end);
  shaper.connect(tone).connect(master);

  // Engine note: revs climb on the approach, then drop as it passes (Doppler).
  for (const [type, ratio, level] of [
    ["sawtooth", 1, 0.5],
    ["sawtooth", 2.01, 0.28],
    ["square", 0.5, 0.22],
  ] as const) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    gain.gain.value = level;
    osc.frequency.setValueAtTime(210 * ratio, t);
    osc.frequency.exponentialRampToValueAtTime(640 * ratio, pass);
    osc.frequency.exponentialRampToValueAtTime(410 * ratio, pass + 0.25);
    osc.frequency.exponentialRampToValueAtTime(230 * ratio, end);
    osc.connect(gain).connect(shaper);
    osc.start(t);
    osc.stop(end + 0.05);
  }

  // Rush of air as it goes by.
  const length = Math.ceil(ctx.sampleRate * 3.6);
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < length; i++) data[i] = Math.random() * 2 - 1;
  const noise = ctx.createBufferSource();
  noise.buffer = buffer;
  const band = ctx.createBiquadFilter();
  band.type = "bandpass";
  band.Q.value = 0.8;
  band.frequency.setValueAtTime(500, t);
  band.frequency.exponentialRampToValueAtTime(2600, pass);
  band.frequency.exponentialRampToValueAtTime(600, end);
  const air = ctx.createGain();
  air.gain.setValueAtTime(0.0001, t);
  air.gain.exponentialRampToValueAtTime(0.5, pass + 0.05);
  air.gain.exponentialRampToValueAtTime(0.0001, end);
  noise.connect(band).connect(air).connect(master);
  noise.start(t);
  noise.stop(end + 0.05);

  window.setTimeout(() => void ctx.close().catch(() => {}), 4000);
}

/**
 * Intro screen for the first page of a browser session: black, the Velociti wordmark and an
 * Enter button. The tap plays the engine sound (browsers allow sound only after a tap), the
 * wordmark speeds off and the screen wipes away. Shown only while <html> carries `data-intro`,
 * which the boot script in app/layout.tsx sets before first paint.
 */
export function Intro() {
  const root = useRef<HTMLDivElement>(null);
  const enterButton = useRef<HTMLButtonElement>(null);
  const leaving = useRef(false);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.hasAttribute("data-intro")) return;
    html.setAttribute("data-intro-ready", "");
    enterButton.current?.focus({ preventScroll: true });
  }, []);

  function enter(withSound: boolean) {
    if (leaving.current) return;
    leaving.current = true;
    try {
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    if (withSound) {
      try {
        playFlyBy();
      } catch {}
    }
    const html = document.documentElement;
    root.current?.classList.add("is-go");
    // Start the Home hero animation as the screen begins to wipe away.
    window.setTimeout(() => {
      if (location.pathname !== "/") return;
      html.classList.add("hero-animate");
      window.setTimeout(() => html.classList.remove("hero-animate"), 4200);
    }, EXIT_MS - 550);
    window.setTimeout(() => html.removeAttribute("data-intro"), EXIT_MS);
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "Escape") {
      enter(false);
      return;
    }
    if (e.key !== "Tab") return;
    // Keep keyboard focus on the intro's two buttons while it covers the page.
    const buttons = Array.from(root.current?.querySelectorAll("button") ?? []);
    if (!buttons.length) return;
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  return (
    <div ref={root} className="intro" role="dialog" aria-modal="true" aria-label="Welcome to Velociti" onKeyDown={onKeyDown}>
      <div className="intro-streaks" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <p className="intro-word">
        Velociti<span className="text-cobalt">.</span>
      </p>
      <div className="intro-actions">
        <button ref={enterButton} type="button" className="intro-enter" onClick={() => enter(true)}>
          Enter
        </button>
        <button type="button" className="intro-skip" onClick={() => enter(false)}>
          Enter without sound
        </button>
      </div>
    </div>
  );
}
