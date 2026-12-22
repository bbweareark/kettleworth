# Slop audit: Kettleworth as it stands, 22 Dec 2026

Pillar 14 (unslop, CC BY 4.0) says existing UI is audited before it is touched, with the signs
named, with file and line. This is that audit. Screens captured to `design/audit-before/`.

**The honest headline: this is not a slop page.** It has real photography, a real week table
built from real plate maths, a block chart that is the product's actual periodisation, a
numbered method list and a typographic footer. There is no 3-up card grid, no glassmorphism,
no gradient headline, no invented metric. A restyle would be the wrong call for most of it.

What is wrong is narrower and more specific, and it is exactly what the owner is asking about.

## The signs, with evidence

| # | Sign | Evidence | Pass |
|---|---|---|---|
| 1 | **Tracked-capital eyebrows, everywhere** | **88 occurrences** of the `eyebrow` / `meta` utilities across `apps/web` and `packages/ui/src`. On the landing alone: "ADAPTIVE STRENGTH TRAINING", "YOUR FIRST BLOCK", "THE BLOCK", "HOW IT DECIDES", "MOVEMENTS / BLOCK LENGTH / SET-BY-SET", "WEEK 5 OF 9 · BUILD", and every table column head | Type |
| 2 | **No kinetic dimension at all** | `useScroll` / `useTransform` / `scrollYProgress`: **0 occurrences** in the whole repo. 28 files import `motion/react` and every one of them is an entrance fade or a one-shot. There is no scroll choreography, no pinned moment, no signature | Motion |
| 3 | **Equal section weight** | Landing sections after the hero are each a full-bleed band with the same left gutter, the same text column and the same vertical rhythm. Nothing dominates, so nothing is a climax | Layout |
| 4 | **Two focal points fighting in the hero** | `components/marketing/hero.tsx`: the giant `8 weeks` figure and the chartreuse headline below it both claim the eye, and the headline is the actual message | Layout |
| 5 | **A 3-up stat row** | "850 movements · 8-12 wk · every" - and "every" is not a measurement, it is a word doing a number's job | Visuals |
| 6 | **One button shape for every job** | The same pill at every level of the hierarchy, primary and secondary separated only by fill | Details |
| 7 | **The spotlight photograph is static** | The one genuinely cinematic asset on the page does nothing. It is a backdrop, not an event | Visuals |

Passes with nothing to report: spacing (the ramp is consistent and deliberate), colour (one
accent, used only on the live thing - this is already right), icons (lucide, one family, used
sparingly), copy (specific, verb-first, no filler - the best thing about the current build).

## The five-line direction

1. The product's subject is **effort against gravity**, and the page does not move.
2. Everything that is a label should be a **measurement or nothing**.
3. One section must be the **climax**, and it should be the thing the product actually does:
   watch a set land and move tomorrow's number.
4. The photography is the only **mass** on the page; it should be driven, not placed.
5. In the gym it stays a heavy instrument. **Nothing in this revamp may cost a tap.**

## Path

**Path B, full revamp of the view layer**, as the owner asked ("completely revamped"). The
contracts are kept: routes, auth, data shapes, the three worlds, the analytics events, the
a11y baseline, the sound system, and every fix from the 27 Nov ship-ready run.

What changes: the display face, the eyebrow habit (all 88), the section rhythm, the hero
archetype, the footer structure, and - the reason for the whole exercise - motion becomes a
system rather than a decoration, with one immersive moment that shows the product's own
mechanism.
