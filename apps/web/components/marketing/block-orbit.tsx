"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { platesPerSide, DEFAULT_BARS_KG } from "@kettleworth/core";
import { cn } from "@kettleworth/ui";

/**
 * The signature: the bar loads itself as you travel the block.
 *
 * Ported from getlayers' **Laocoon** (free tier, commercial licence), whose behaviour is "a
 * cinematic sculpture you orbit as you scroll". What was taken is that behaviour - an object
 * that assembles and turns as the page is travelled - and nothing else. Its WebGL renderer and
 * its liquid-metal shader were dropped on purpose: ARCHITECTURE.md keeps the stack boring, a
 * renderer is a dependency and a battery cost, and this product already owns the only texture
 * it needs, which is real plate maths.
 *
 * `design/AUDIT.md` found `useScroll` at **zero occurrences** in the repository - 28 files
 * imported motion and every one was an entrance fade. This is the first scroll-linked thing in
 * the app, and it is linked to the one number that matters: travel the nine weeks of a block
 * and the bar gains a plate per week, while each week's figure widens on the type's own width
 * axis as its load rises (`--load-width`, DESIGN.md).
 *
 * Transform and opacity only. Nothing animates a layout property, nothing is pinned, and
 * `prefers-reduced-motion` collapses it to the final frame - a fully loaded bar at the peak
 * week - which is a legitimate still of the same information rather than an empty box.
 */

/** The nine weeks of the reference block, in kilos: three up, one back, then higher again. */
const WEEKS = [100, 102.5, 105, 85, 107.5, 110, 112.5, 90, 117.5] as const;
const PEAK = Math.max(...WEEKS);
const LIGHTEST = Math.min(...WEEKS);

/** 76% at the lightest week, 100% at the peak - the whole axis Bricolage carries. */
const widthFor = (kg: number) => 76 + ((kg - LIGHTEST) / (PEAK - LIGHTEST)) * 24;

export function BlockOrbit() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start 0.95", "center 0.55"] });
  /* One spring on the progress rather than one per child: a single source of smoothing. */
  const travelled = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });
  const settled = useTransform(travelled, (t) => (reduce ? 1 : t));

  return (
    <div ref={track} className="relative">
      <LoadedBar progress={settled} />
      <WeekRail progress={settled} />
    </div>
  );
}

/**
 * The bar. Plates arrive from outside the frame and seat against the collar, the way they are
 * actually loaded, and the assembly turns a few degrees as it fills so the object reads as a
 * thing in space rather than a chart lying on its back.
 */
function LoadedBar({ progress }: { progress: MotionValue<number> }) {
  const rotate = useTransform(progress, [0, 1], [-4.5, 2]);
  const lift = useTransform(progress, [0, 1], [24, 0]);
  /* The stack for the peak week, from the project's own loader maths - not a drawing. */
  const { plates } = platesPerSide(PEAK, DEFAULT_BARS_KG.metric.barbell, "metric");

  return (
    <motion.div
      aria-hidden
      style={{ rotate, y: lift }}
      className="relative mx-auto flex h-28 w-full max-w-[52rem] items-center justify-center sm:h-36"
    >
      <div className="absolute inset-x-[-6%] top-1/2 h-[6px] -translate-y-1/2 bg-fg-subtle sm:h-[8px]" />
      {[-1, 1].map((side) => (
        <div
          key={side}
          className={cn(
            "absolute top-1/2 flex -translate-y-1/2 items-center gap-[3px]",
            side < 0 ? "right-1/2 mr-10 flex-row-reverse sm:mr-14" : "left-1/2 ml-10 sm:ml-14",
          )}
        >
          {plates.map((kg, i) => (
            <Plate key={`${side}-${i}`} kg={kg} i={i} side={side} progress={progress} count={plates.length} />
          ))}
        </div>
      ))}
      {[-1, 1].map((side) => (
        <div
          key={`collar${side}`}
          className={cn(
            "absolute top-1/2 h-7 w-[6px] -translate-y-1/2 bg-fg-subtle sm:h-9",
            side < 0 ? "right-1/2 mr-9 sm:mr-[3.25rem]" : "left-1/2 ml-9 sm:ml-[3.25rem]",
          )}
        />
      ))}
    </motion.div>
  );
}

/** One plate. Heavier plates are taller, which is true of real plates and is free hierarchy. */
function Plate({ kg, i, side, progress, count }: { kg: number; i: number; side: number; progress: MotionValue<number>; count: number }) {
  /*
   * Each plate seats during its own slice of the travel. The opacity floor matters: with a
   * floor of 0 the section renders as an empty bar before it is scrolled to, which is what a
   * full-page screenshot and a slow connection both see, and an empty bar reads as broken
   * rather than as waiting. Ghosted-then-solid says "not yet" instead.
   */
  const from = (i / count) * 0.72;
  const x = useTransform(progress, [from, from + 0.2], [side * 110, 0]);
  const o = useTransform(progress, [from, from + 0.08], [0.16, 1]);
  const h = kg >= 20 ? "h-24 sm:h-32" : kg >= 15 ? "h-20 sm:h-28" : kg >= 10 ? "h-16 sm:h-24" : kg >= 5 ? "h-12 sm:h-16" : "h-9 sm:h-12";

  return <motion.span style={{ x, opacity: o }} className={cn("block w-[9px] bg-volt sm:w-[11px]", h)} />;
}

/**
 * The rail of weeks under the bar. Each week's figure sits at its own point on the width axis,
 * so the type physically widens through a build and narrows across the two deloads. The list
 * is the accessible version: a reader gets nine weeks and nine loads whatever the motion does.
 */
function WeekRail({ progress }: { progress: MotionValue<number> }) {
  return (
    <ol className="mx-auto mt-10 grid w-full max-w-[52rem] grid-cols-9 gap-[2px]" aria-label="Nine weeks of a block, in kilograms">
      {WEEKS.map((kg, i) => (
        <WeekCell key={i} kg={kg} i={i} progress={progress} />
      ))}
    </ol>
  );
}

function WeekCell({ kg, i, progress }: { kg: number; i: number; progress: MotionValue<number> }) {
  const deload = i > 0 && kg < WEEKS[i - 1]!;
  const reached = (i + 0.6) / WEEKS.length;
  const opacity = useTransform(progress, [reached - 0.12, reached], [0.38, 1]);

  return (
    <li>
      <motion.div style={{ opacity }}>
        <div className={cn("h-[3px] w-full", deload ? "bg-rule-strong" : "bg-volt")} />
        <p className="mt-2 hidden text-[11px] tabular text-fg-subtle sm:block">{String(i + 1).padStart(2, "0")}</p>
        <p
          className="figure-live mt-0.5 text-[clamp(0.85rem,2.5vw,1.7rem)]"
          style={{ ["--load-width" as string]: `${widthFor(kg)}%` }}
        >
          {kg}
        </p>
      </motion.div>
    </li>
  );
}
