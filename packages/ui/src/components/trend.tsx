import { cn } from "../lib/cn";

/**
 * The change against a stated comparison, ported from Astryx's dashboard template (pillar 11,
 * `design/refs/appscreens-astryx`).
 *
 * Astryx sets a statistic as **label, figure, delta with direction, sparkline over a stated
 * period** - "Monthly Visitors / 27.3k / +19.2% / Last 30 days vs Previous". The delta and
 * the period are what turn a number into a reading; a figure on its own says what, never
 * whether that is good.
 *
 * Only the delta lives here. The sparkline half of that anatomy **already existed** in
 * `coach-pulse.tsx` with the same two-point minimum, and a second copy is precisely the
 * duplication dimension 5 of the ship-ready audit exists to catch - so that one gained an
 * optional label instead and is used as it stands.
 *
 * Direction is carried by the arrow and the word as well as the colour, so it survives being
 * read in greyscale or by somebody who cannot separate the two hues. Colour alone is never
 * the signal.
 */
export function Delta({ from, to, period = "on last week", className }: { from: number; to: number; period?: string; className?: string }) {
  /* No baseline is not "no change": it is no reading at all, and saying nothing is correct. */
  if (!from) return null;
  const pct = Math.round(((to - from) / from) * 100);
  if (!Number.isFinite(pct)) return null;
  const flat = pct === 0;
  const up = pct > 0;

  return (
    <span className={cn("inline-flex items-baseline gap-1 text-xs", flat ? "text-fg-subtle" : up ? "text-volt" : "text-fg-muted", className)}>
      <span aria-hidden>{flat ? "\u2013" : up ? "\u2191" : "\u2193"}</span>
      <span className="tabular">{flat ? "level" : `${Math.abs(pct)}%`}</span>
      <span className="text-fg-subtle">{period}</span>
    </span>
  );
}
