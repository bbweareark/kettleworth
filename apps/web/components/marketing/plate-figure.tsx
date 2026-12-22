"use client";
import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";
import { platesPerSide, DEFAULT_BARS_KG } from "@kettleworth/core";

/**
 * The footer figure: the plate maths, drawn.
 *
 * Pillar 12 (hairline.lucasmarkes.com) - a pointer-reactive line figure that explains a
 * mechanism rather than decorating a space. Drawn on its rules and **vendored, not depended
 * on**: Hairline is pre-1.0 and ARCHITECTURE.md carries no waiver for one, so what is taken is
 * the method (thin strokes, one accent, the figure responds to where the pointer is) and none
 * of the package.
 *
 * The mechanism is the one a lifter actually has to do in their head at the rack: given a
 * target weight and a 20kg bar, which plates go on each side. It is computed by the project's
 * own `platesPerSide`, so the drawing cannot drift from what the app prescribes - if the
 * loader maths changes, this figure changes with it.
 *
 * Move the pointer across it and the target moves with you, from an empty bar to 180kg. On
 * touch, and at reduced motion, it simply shows a sensible loaded bar: no interaction is
 * required to understand it, which is the Hairline rule that matters.
 */
const MIN = 20;
const MAX = 180;

export function PlateFigure() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const [target, setTarget] = useState(100);

  const { plates } = platesPerSide(target, DEFAULT_BARS_KG.metric.barbell, "metric");

  function track(e: React.PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch" || !box.current) return;
    const r = box.current.getBoundingClientRect();
    const t = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    /* Snap to 2.5kg, which is the smallest change the loader can actually make. */
    setTarget(Math.round((MIN + t * (MAX - MIN)) / 2.5) * 2.5);
  }

  return (
    <div
      ref={box}
      onPointerMove={track}
      className="relative w-full select-none"
      role="img"
      aria-label={`How a bar is loaded: ${target} kilograms is a 20 kilogram bar plus ${plates.join(", ")} per side.`}
    >
      <svg viewBox="0 0 400 76" className="w-full" aria-hidden>
        {/* The bar: one hairline, bleeding past both ends of the frame. */}
        <line x1="0" y1="38" x2="400" y2="38" stroke="currentColor" strokeWidth="1.25" className="text-fg-subtle" />
        {/* Collars. */}
        <line x1="150" y1="25" x2="150" y2="51" stroke="currentColor" strokeWidth="1.25" className="text-fg-subtle" />
        <line x1="250" y1="25" x2="250" y2="51" stroke="currentColor" strokeWidth="1.25" className="text-fg-subtle" />
        {[-1, 1].map((side) =>
          plates.map((kg, i) => {
            const h = 10 + Math.min(26, kg * 1.3);
            const gap = 5.5;
            const x = side < 0 ? 148 - i * gap : 252 + i * gap;
            return (
              <line
                key={`${side}-${i}`}
                x1={x}
                y1={38 - h}
                x2={x}
                y2={38 + h}
                stroke="currentColor"
                strokeWidth="2.5"
                className="text-volt"
              />
            );
          }),
        )}
      </svg>
      <p className="mt-3 text-xs text-fg-subtle">
        <span className="tabular text-fg">{target} kg</span> is a 20 kg bar and{" "}
        {plates.length ? <span className="tabular">{plates.join(" + ")}</span> : "nothing"} a side.
        {!reduce ? <span className="hidden sm:inline"> Move across to load it.</span> : null}
      </p>
    </div>
  );
}
