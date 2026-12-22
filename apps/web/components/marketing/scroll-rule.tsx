"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";

/**
 * A 2px rule across the top edge that fills as the page is travelled.
 *
 * A detail of the full-screen nav rather than a navbar type of its own - the registry had
 * already handed `progress bar` to two sibling apps, and Lamborghini's actual nav is
 * MENU-beside-a-rule opening an overlay, which is the type recorded in `design/choices.json`.
 *
 * It earns its place here because this product's subject *is* progress through a block, so a
 * rule that reports how far you have travelled is the page agreeing with the thing it sells.
 * At reduced motion it is not animated and not shown: a bar that jumps in steps is worse than
 * no bar, and nothing is lost - the page's own headings already say where you are.
 */
export function ScrollRule() {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const width = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  if (reduce) return null;
  return (
    <motion.div
      aria-hidden
      style={{ scaleX: width }}
      className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-volt"
    />
  );
}
