import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { WeekTable } from "@/components/marketing/week-table";
import { BlockOrbit } from "@/components/marketing/block-orbit";
import { KineticHero } from "@/components/marketing/kinetic-hero";
import { ScrollRule } from "@/components/marketing/scroll-rule";
import { PlateFigure } from "@/components/marketing/plate-figure";
import { Reveal } from "@/components/motion/reveal";
import { artSrcSet } from "@/lib/art-srcset";
import { getSession } from "@/lib/session";

export const dynamic = "force-dynamic";

/*
 * Rebuilt 22 Dec 2026 against design/SECTION-MAP.md, DNA Lamborghini.com.
 *
 * What changed and why, from design/AUDIT.md:
 *
 *   The page alternates **dark and bone bands**. It used to be dark everywhere, which meant
 *   every section weighed the same and nothing was a climax (audit sign 3). The reference
 *   alternates full-bleed dark canvases, where photography dominates, with light editorial
 *   surfaces. Dark carries the iron; bone carries the reading.
 *
 *   **Every tracked-capital eyebrow is gone.** The audit counted 88 across the app and the
 *   Hallmark Floor bans them outright. Where a label was load-bearing it became a sentence;
 *   where it was decoration it was deleted. Nothing on this page is set in tracked capitals
 *   below display scale.
 *
 *   **The 3-up stat row is deleted.** It read "850 movements / 8-12 wk / every", and "every"
 *   is a word doing a number's job. The two facts that survive are in the sentence.
 *
 *   **The block is now the climax** and the only scroll-driven thing: travel it and the bar
 *   loads itself. See block-orbit.tsx.
 */
const METHOD = [
  {
    n: "01",
    h: "It reads the set you just logged",
    b: "Reps above the target and the effort low? The next set goes up. Three reps short, or the effort at 9.5? It comes down. The decision is arithmetic, and it shows you the arithmetic.",
  },
  {
    n: "02",
    h: "The deload is written in from the start",
    b: "Three weeks up, one week back, then higher than before. Blocks are eight to twelve weeks, and the easy week is the reason the hard weeks keep working.",
  },
  {
    n: "03",
    h: "Accessories rotate, the main lifts do not",
    b: "Week A and week B swap the accessory work so you are not doing the same six movements for three months. Squat, bench, deadlift and row stay put, because that is what progress is measured against.",
  },
  {
    n: "04",
    h: "A bad night changes today, not the plan",
    b: "Connect a wearable and poor sleep eases today's loads by a measured percentage. The block underneath is untouched.",
  },
];

export default async function Landing() {
  const session = await getSession();
  const cta = session ? { href: "/app", label: "Open app" } : { href: "/sign-up", label: "Start free" };

  return (
    <>
      <ScrollRule />
      <main>
        {/* 1 — Dark. Full-bleed photograph, headline cropped by the right edge. */}
        <KineticHero cta={cta} />

        {/* 2 — Dark. The week, as a table. The product is a table, so one section is one. */}
        <section id="week" className="band-dark">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-section sm:px-6">
            <Reveal>
              <div className="mb-8 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold uppercase leading-[0.96] tracking-[-0.01em]">
                  This is the week
                </h2>
                <p className="text-sm text-fg-subtle">Week 5 of 9, a build week</p>
              </div>
              <WeekTable />
            </Reveal>
          </div>
        </section>

        {/* 3 — Dark. The climax: scroll it and the bar loads itself. */}
        {/* overflow-x-clip because the bar is meant to run past both edges of the frame
            (`inset-x-[-6%]` in block-orbit) - without a clipping ancestor that bleed became
            19px of horizontal page scroll, which the ship gate forbids. */}
        <section id="block" className="band-dark overflow-x-clip border-y border-rule">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-[clamp(4rem,12vh,8rem)] sm:px-6">
            <Reveal>
              <h2 className="mb-2 font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold uppercase leading-[0.96] tracking-[-0.01em]">
                Nine weeks, one bar
              </h2>
              <p className="measure mb-14 text-base text-fg-muted">
                Three weeks up, one week back, then higher than before. Travel it and watch the
                bar load itself: every plate here is the weight the engine would actually
                prescribe.
              </p>
            </Reveal>
            <BlockOrbit />
          </div>
        </section>

        {/* 4 — Bone. The first light band on the page; the contrast is the pacing. */}
        <section id="method" className="band-light">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-section sm:px-6">
            <Reveal>
              <h2 className="mb-10 font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold uppercase leading-[0.96] tracking-[-0.01em]">
                How it decides
              </h2>
            </Reveal>
            {METHOD.map((m, i) => (
              <Reveal key={m.n} delay={i * 0.06}>
                <article className="grid gap-x-8 gap-y-2 border-t border-rule py-8 sm:grid-cols-[4rem_minmax(0,20rem)_minmax(0,1fr)]">
                  <p className="font-display text-2xl font-bold tabular opacity-40">{m.n}</p>
                  <h3 className="font-display text-xl font-semibold">{m.h}</h3>
                  <p className="measure text-base text-fg-muted">{m.b}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 5 — Dark. The statement, with the one remaining photograph. */}
        <section className="band-dark">
          <div className="mx-auto grid w-full max-w-[1200px] gap-10 px-4 py-section sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,24rem)] lg:items-end">
            <Reveal>
              <p className="font-display text-[clamp(1.6rem,3.4vw,2.6rem)] font-semibold leading-[1.08] tracking-[-0.01em]">
                Hit every rep and the bar goes up. Sleep badly and today eases off. Nothing
                happens silently, and nothing happens for a reason you cannot read.
              </p>
              <p className="measure mt-6 text-base text-fg-muted">
                Eight hundred and fifty movements, each with its cues and its common mistakes,
                across blocks of eight to twelve weeks.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <picture>
                <source type="image/webp" srcSet={artSrcSet("/art/grip.jpg")} sizes="(min-width: 1024px) 24rem, 100vw" />
                <img
                  src="/art/grip.jpg"
                  alt="Chalked hands gripping a loaded barbell"
                  width={900}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square w-full object-cover"
                />
              </picture>
            </Reveal>
          </div>
        </section>

        {/* 6 — Bone. The close, and the drawn mechanism that sits above the footer. */}
        <section className="band-light">
          <div className="mx-auto w-full max-w-[1200px] px-4 py-section sm:px-6">
            <Reveal>
              <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
                <div>
                  <h2 className="font-display text-[clamp(1.75rem,4vw,2.75rem)] font-bold uppercase leading-[0.96] tracking-[-0.01em]">
                    Twenty questions,
                    <br />
                    then an eight-week block
                  </h2>
                  <p className="measure mt-5 text-base text-fg-muted">
                    Answer them once. The block is written around your body, your kit and the
                    days you can actually train, and it keeps moving after that.
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-px">
                  <Link
                    href={cta.href}
                    className="group inline-flex h-[72px] items-center gap-3 bg-volt px-6 text-base font-semibold text-volt-fg transition-colors hover:bg-volt/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
                  >
                    {cta.label}
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
                  </Link>
                  <Link
                    href="/library"
                    className="inline-flex h-[72px] items-center border border-rule px-6 text-base transition-colors hover:border-fg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
                  >
                    See the library
                  </Link>
                </div>
              </div>
              <div className="mt-16 border-t border-rule pt-10">
                <PlateFigure />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
