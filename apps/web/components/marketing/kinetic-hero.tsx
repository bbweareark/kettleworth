"use client";
import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { Pause, Play, ArrowRight } from "lucide-react";
import { artSrcSet } from "@/lib/art-srcset";

/**
 * The hero, ported from lamborghini.com/en-en (`design/refs/dna-lamborghini`, captured and
 * measured 22 Dec 2026).
 *
 * Three things were taken, and they are all visible in the reference screenshot:
 *
 * 1. **The headline is cropped by the viewport edge.** Lamborghini lets "TEMERARIO SUPER
 *    TROFEO" run off the right-hand side; the word is not made to fit the column, the column
 *    is allowed to lose it. Measured live: 120px on a 110px line-height, weight 400,
 *    uppercase. That crop is what makes the type read as architecture rather than as a banner,
 *    and it is the single biggest change from the old hero, which was a tidy left column with
 *    a giant `8` and a headline fighting it for the eye.
 * 2. **One hard-edged action.** Measured: 72px tall, 24px padding, `border-radius: 0`, flat
 *    fill, no border, no shadow.
 * 3. **A visible pause control.** The reference puts one next to its slide indicators. It is
 *    the honest version of a motion toggle: `prefers-reduced-motion` is already respected
 *    below, but a person who simply does not want the image drifting can stop it with a
 *    button they can see, which no media query offers them.
 *
 * What was not taken: the carousel (one statement, not a rotation), the Giallo yellow, and
 * the small tracked-capital label above the headline - `design/AUDIT.md` counted 88 of those
 * across the app and the Floor bans them.
 */
export function KineticHero({ cta }: { cta: { href: string; label: string } }) {
  const reduce = useReducedMotion();
  const [running, setRunning] = useState(true);
  const frame = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: frame, offset: ["start start", "end start"] });

  /* The photograph drifts a little slower than the page. Transform only, and switched off
     entirely when the person has asked for stillness either way. */
  const still = reduce || !running;
  const y = useTransform(scrollYProgress, [0, 1], ["0%", still ? "0%" : "14%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, still ? 1 : 1.08]);

  return (
    <section ref={frame} aria-label="Your first block" className="relative isolate overflow-hidden band-dark">
      <motion.div style={{ y, scale }} className="absolute inset-0 -z-10">
        <picture>
          <source type="image/webp" srcSet={artSrcSet("/art/landing.jpg")} sizes="100vw" />
          <img
            src="/art/landing.jpg"
            alt=""
            width={2400}
            height={1350}
            fetchPriority="high"
            decoding="async"
            className="size-full object-cover object-center"
          />
        </picture>
      </motion.div>
      {/*
        The scrim lets 120px of white type sit on a photograph and still pass 4.5:1, and it has
        to do that without burying the photograph - the first attempt washed the whole frame
        and the spotlight went black, which defeated the point of a full-bleed image. So it is
        two gradients that each cover only where type actually lands: a band behind the
        headline at the top-left, and a foot behind the paragraph and the buttons. The middle
        of the frame, where the kettlebell and its light are, is left alone.
      */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(120%_85%_at_8%_78%,#0d0f10_0%,#0d0f10e6_32%,transparent_72%)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-[#0d0f10] via-[#0d0f10b3] to-transparent" />

      <div className="flex min-h-[86svh] flex-col justify-end pb-10 pt-28 sm:min-h-[92svh] sm:pb-14">
        {/*
          No max-width container and no right padding: the headline is meant to be lost off the
          right edge on a wide screen, exactly as the reference loses its model name. `pr-0`
          is deliberate and is the whole point of this block.
        */}
        <h1 className="pl-4 pr-0 font-display text-[clamp(3rem,11.5vw,7.5rem)] font-bold uppercase leading-[0.92] tracking-[-0.01em] sm:pl-6 lg:whitespace-nowrap">
          Eight weeks,
          <br />
          written for you
        </h1>

        <div className="mx-auto mt-8 w-full max-w-[1200px] px-4 sm:px-6">
          <p className="measure text-base text-fg-muted sm:text-lg">
            Kettleworth writes the block, reads every set you log, and moves tomorrow&apos;s
            numbers before you get there. One sheet. No guessing what to do next.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-px">
            {/* 72px tall, 24px padding, zero radius - the measured anatomy of the reference. */}
            <Link
              href={cta.href}
              className="group inline-flex h-[72px] items-center gap-3 bg-volt px-6 text-base font-semibold text-volt-fg transition-colors hover:bg-volt/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
            >
              {cta.label}
              <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              href="/library"
              className="inline-flex h-[72px] items-center border border-rule-strong px-6 text-base transition-colors hover:border-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
            >
              Browse the library
            </Link>
          </div>
          <p className="mt-5 text-xs text-fg-subtle">No card. Twenty questions. Cancel whenever.</p>
        </div>
      </div>

      {!reduce ? (
        <button
          type="button"
          onClick={() => setRunning((r) => !r)}
          aria-pressed={!running}
          className="absolute bottom-6 right-4 grid size-11 place-items-center border border-rule-strong text-fg-muted transition-colors hover:border-fg hover:text-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt sm:right-6"
        >
          {running ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
          <span className="sr-only">{running ? "Stop the background moving" : "Let the background move"}</span>
        </button>
      ) : null}
    </section>
  );
}
