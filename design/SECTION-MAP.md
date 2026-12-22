# SECTION-MAP: what each surface replicates

**Rewritten 27 Oct 2026 for the Path B revamp.** One row per surface, mapped to the reference
section it ports, with the values it must hit. Build against this file, not against memory.

## The through-line

Every screen answers one question with one number, rendered at `--text-figure` (96px) or
larger, with everything else as support type around it. That is the signature idea, and it is
the reason the DNA was chosen: Integrated Biosciences carves hierarchy by size, not weight.

| Screen | The one number | Supporting |
|---|---|---|
| Today | Load lifted this week | Session to do, readiness, streak |
| Session | The weight on the bar | Set track, reps, effort |
| Progress | Estimated max on the lift in view | Curve, history |
| Nutrition | Calories remaining today | Macro bars |
| Programme | Week number of the block | Day table |
| Community | Your Growth | Board |

## Surface map

| Surface | Replicates | Measured target |
|---|---|---|
| **App shell** | IB's rounded inset canvas over a darker ground (`dna-integrated-biosciences/desktop.png`) | Ground `#16191a`, content inset with `--radius-xl` at desktop, full-bleed on phone |
| **Navigation** | Clonix full-screen nav (`navbar-clonix`) for the overflow, triggered by a floating pill, the pill group is IB's and Get Ripe's | Trigger: 44px pill, top-right, floats over content. Open: full-screen, items at `--text-2xl`, one per row, thumb-reachable. **The five-tab strip stays** (h-16, volt disc on the current tab): it was removed for one build and the owner asked for it back, and it is one tap where the thumb already is. Desktop gets the same five as a pill group |
| **Today hero** | Lando Norris (`hero-lando-norris/scrolled.png`): full-bleed photograph bleeding edge to edge, the figure carried on black beneath it | Image 16:9 full-bleed, no border, no radius at the top edge. Figure at 96px directly under it, accent on the second line |
| **Primary action** | Get Ripe (`cta-get-ripe/mobile.png`): a filled pill in the nav, paired pills under the headline | Sticky bottom pill, 56px tall, `--radius-pill`, volt fill, ink text. Exactly one per viewport |
| **Session console** | 21st.dev Number Pad (`components-21st-numberpad`), kept, it is the only control that reaches every value | Figure at 96px, keypad 3×4, keys 56px, one commit |
| **Footer** | Decimals (`footer-decimals`), Bold | Oversized wordmark, few links, volt rule above |
| **Figures** | IB's display treatment | Antonio, tracking −0.03em at 96px, tabular. The label is the page's `h1`; an empty figure drops to `--text-2xl` rather than rendering a dash at 96px |

## Carried over unchanged

Not everything from the old system was wrong, and a revamp that throws away working parts to
look busy is its own failure:

- **The keypad.** It is the only weight control that reaches 0, 0.5, 1 and 137.5. Rethemed,
  not replaced.
- **`loadLadder()`** and the plate maths. Correct domain logic, now feeding the keypad's quick row.
- **One statement of the target**, the plain-word effort scale, and the set track reading
  "done / now / to come". Those were comprehension wins, not styling.

## Deliberate deviations from the references

| Deviation | Why |
|---|---|
| Accent is chartreuse `#ccff1a`, not IB's pale lime `#cef79e` | IB's is a biological signal at low chroma; this product needs a floodlit one. Lando Norris and Get Ripe both land on high-chroma yellow-green for performance |
| Two display sizes (96/132px), not IB's six above 58px | A phone-first product. The reference is a desktop marketing site |
| Section gap 56px on phone, against the reference's 80–120px | Same reason |
| Pill buttons, where IB uses 8px radius | Taken from Get Ripe and Lando Norris, both of which use pills for actions; IB's own CTA is a pill pair too |


## Built, 27 Oct 2026

Every row above is implemented and verified against a running server (see the verification log
in `UI-DECISIONS.md`). Two deviations were added during the build and are recorded in the
table: the tab strip stays alongside the full-screen menu, and the hero renders as a sibling of
the content column rather than inside it, because a negative gutter cannot reach the canvas
edge on a wide screen.


---

# Style system: section map (23 Nov 2026)

Three worlds, one app. A style never changes the information architecture, the routes or the
through-line (one number per screen, one action per viewport); it changes the surface that
number lives on. Carbon is shipped and signed off and appears here unchanged for comparison.

| | **Carbon** *(shipped)* | **Arc** *(new, lead)* | **Sanctuary** *(new)* |
|---|---|---|---|
| DNA | Integrated Biosciences | **Locomotive** + Charlie's red wall | **Structured** |
| Ground | ink `#16191a`, dark | **paper `#ffffff`, light** | **putty `#c4c3b6`, warm** |
| Type | Antonio condensed | one grotesk, **weight 400 only** | a classical serif |
| Hierarchy | size + negative tracking | **size and white space alone** | size + a drawn arch |
| Radius | 8/12/18/28 + pills | **0 everywhere** | 0 on surfaces, pill on actions |
| Accent | volt, on small elements | **alarm red, full-bleed only** | aged gold, hairline only |
| Figure | 96px on ink | **70–110px on paper** | 94px inside an arch |
| Signature | the load is the largest thing | **a set lands** | **the arch fills** |

## What each surface becomes, per style

| Surface | Carbon | Arc, ported from Locomotive | Sanctuary, ported from Structured |
|---|---|---|---|
| **Screen head** | full-bleed photo, figure beneath | **labels scattered around a hard-edged portrait image** (`dna-locomotive/scrolled.png`: "Seven Years" above-left, "Running" offset lower-left, the date right of the image, a hairline rule and an arrow bottom-right), not a stack | figure centred inside a drawn arch on putty |
| **Set track** | pills, volt on the live one | **boxed hairline caps cells**, the `OPS|DES|DEV` device from the hero capture | stone tablet cells, ruled |
| **Set committed** | toast | **impact frame: the screen takes a full-bleed alarm-red slide for 280ms**, Locomotive's blood-red field used as an event, not a colour | the arch gains one filled segment |
| **Nav** | tabs + floating pill | **comma-separated run** ("Work, Agency, Careers, Store"), tabs kept at the thumb | tabs, labels in small caps |
| **Row device** | hairline + arrow | **hairline rule above a right-set label with an arrow** | hairline + arch tick |
| **Rest** | the new rest screen, below | same screen, ink on paper | same screen, warm |

## The rest period, rebuilt (all styles)

The owner's verdict on the rest deck was "its bad and we need to replace that completly", and
on the session "the ui is a lot confusing". Both come from the same cause: the rest screen is
an arcade. Five tabs, Rush, Quiz, Breathe, Call it and Tip, of unrelated content, none of which
is what a person actually needs while resting, and a tab bar inside a screen that already has
a tab bar.

**It is replaced by one screen with one job: what is next, and when to go.**

| Row | What it is | Why it earns the space |
|---|---|---|
| The clock | the countdown, the largest thing on the screen | the only question rest actually asks |
| Next up | the next set stated once - weight, reps or seconds, effort | so nobody has to remember it |
| On the bar | what to load for that weight | the one piece of maths worth doing for someone |
| Breathe | a single optional guided breath, the default content, no tab | slower breathing drops heart rate between sets; it is the one thing on the old deck that was real |

Everything else goes: no quiz, no word game, no prediction, no rotating tips, no tab bar.
Growth still accrues from training, not from playing a game during it.

**As built (23 Nov 2026), with two deviations from the row table above:**

- **On the bar is words, not the plate glyph.** The glyph reads plates by relative height,
  which says nothing when the answer is one plate a side, and the console two rows below the
  clock already draws it. The rest screen says "On the bar: 20 kg a side".
- **Breathe is not a control.** It is a square in the support ramp that grows on the way in and
  shrinks on the way out, with the word under it, and nothing to press. Drawing it in the
  accent made a second volt shape the size of the clock, which competed with the clock; the
  accent on this screen belongs to the figure.

Two things the screen could not state before were fixed underneath it, because the next set
had nothing to show: `repUnitFor` now decides whether a movement is counted in reps or held in
seconds, and a set that lands on target carries its weight onto the sets that remain. The
first session of a block prescribes no load at all, so until that carry existed every set
asked for the weight again from zero.


## The style system, as built (23 Nov 2026)

What shipped, and what the per-style table above still describes rather than records.

**Built.** `data-style` on `<html>`, read on the server from a cookie so the first paint is
already in the member's world, with the profile as the record of record and a `styleLockedAt`
stamp. Three complete token worlds (ground, surfaces, rules, text ramp, radius ramp, fonts)
crossed with both lights, six combinations, all measured. Both signatures: Arc's impact frame
and struck figure on a committed set, Sanctuary's arch of wedge stones replacing the session
progress bar. A voice per world for the four places a member is addressed directly, so the
reward language changes and the coaching facts do not. A picker at `/app/style` that renders
each world in its own tokens and its own light rather than describing it, with the lock asking
before it moves anyone.

**Two things a token could not carry**, both written as one unlayered rule each: Arc's figure
weight, because Locomotive's single 400 is unreadable at arm's length as a load, and
Sanctuary's lining figures, because Young Serif defaults to old-style and a zero read as a
letter o. A third, `rounded-full`, needed the same treatment: Tailwind compiles it to a literal
`calc(infinity * 1px)` rather than to the radius ramp, so the pills could not take each
world's shape from a variable.

**Not built yet**, and still only described above: Arc's scattered-label screen head and
episode week, and Sanctuary's figure-inside-an-arch head. Those are per-surface compositions on
Today and Programme rather than token work, and they are the next piece.

**One fix the styles turned up.** The session screen never had the page gutter or the top
clearance every other screen gets from `Screen`: the console ran to the bezel on a phone and
the floating nav pill sat on top of the restart control. Both are now the same spine as
everywhere else.


## Arc's screen head and episode week, as built (23 Nov 2026)

**The head**, every screen, replacing the photograph-and-figure stack in Arc only. An L rather
than a stack, which is what Locomotive's own head does
(`design/refs/dna-locomotive/scrolled.png`): the date up and to the left with the episode
opposite it, a hairline, a hard-edged character top right, the screen's own name set
vertically down the left edge, the figure bottom left crossing the character on the diagonal,
a hairline, and the wordmark with an arrow in the bottom corner. Nothing is centred and
nothing is a card.

| Element | Measurement | From |
|---|---|---|
| Character | 270px phone / 340px desktop, right aligned, top aligned, at most 66% of the column | Locomotive's image block, which is never full bleed |
| Figure | `--text-figure`, bottom left, overlapping the character's lower edge | the through-line: one number, larger than anything else |
| Vertical label | `meta`, `writing-mode: vertical-rl`, bottom left | Locomotive's caps label beside its image |
| Rules | one above, one below, both hairline | Locomotive's own frame |
| Speed lines | six hairlines, drawn right to left behind the character | the one drawn mark this world adds |

**The episodes.** "Week ahead" becomes "The arc": every session numbered from the first one
ever completed, the current one inverted to the band colour and carrying the only red mark on
the screen, the rest listed as a chapter index with a hairline each and the metadata pushed
right. No cards, which is what the four-card grid it replaces was.

**Motion**, inside the two-signature budget and all of it gated by `useReducedMotion`: the
character arrives by a hard wipe from the right rather than a fade, the speed lines draw
themselves outward, each episode row wipes in left to right with a capped stagger, and the
current episode's red mark scales in last. None of it moves again once it has landed.

**Still not built:** Sanctuary's own head, where the figure sits inside a drawn arch. Carbon
and Sanctuary share the photograph head until then.


## Arc, made transformative (23 Nov 2026)

The owner's verdict on the first cut was "the anime version of the app looks same, no ui
change is there". Two things were true at once.

**The first was a product failure, not a design one.** Every account starts in Carbon, the
world is locked, and the only way to change it was a panel in Settings nobody had a reason to
open. He had almost certainly never been in Arc. Today now asks once, in the place everybody
lands, showing the three grounds in their own tokens rather than describing them, and the ask
disappears for good once a world is chosen.

**The second was fair.** Arc had a head and a palette, so the forty minutes you actually spend
in the app, the session, was still Carbon with square corners. Three things fix that, and all
three are about casting the member as the protagonist rather than about decoration.

| Moment | What it is | Why it earns the screen |
|---|---|---|
| **The title card** | Opening a session opens on a full-screen card: EPISODE NN, the session name at `--text-figure` in caps, a line naming them, the round count, the character standing ready on a halftone field. Leaves on its own in 2.2s and on any tap | An episode is announced. This is the single moment that turns a workout into a chapter, and it costs 2 seconds |
| **The character band** | A band above the console carrying the same character in three states, waiting, straining, fist up. A landed set throws him into the strain frame for a beat; the last set of an exercise puts the fist up | The session screen was the world's blind spot. Someone is doing this, and now the screen knows |
| **The clear** | The last set of the session takes the screen: EPISODE NN COMPLETE, the line, the sets and the tonnage they just moved, and the fist | A chapter that just stops is not a chapter |

Measurements: title card and clear use `bg-bg`/`text-fg`, never the band colour, because in a
dark session a full-screen inverted card is a flashbang in a gym. The screen tone is a 7px dot
grid in the current colour under a radial mask, referenced from scrolltide's Halftone Mono
(`design/refs/motion-scrolltide-halftone`); their shader is premium, so the dots are written
here rather than copied. The character band is 112px on a phone, 128px from `sm`.

Motion, all gated by `useReducedMotion`: the title wipes in from the left, the character cuts
in from the right, the clear scales its figure down into place, and the character band cross
fades between states in 280ms. Nothing loops, and nothing animates twice.

The title card's `enabled` comes from the server rather than from the client style hook: it
covers the whole screen, so deciding it after hydration would show a frame of the session
first, which is the one thing a title card exists to prevent.


## Arc re-founded: charge, burst, shake (23 Nov 2026)

"Still the design looks very weak and amateur, the anime one especially, it is just images.
I want the images to animate like a proper animation, like Goku charging up."

The note was about the DNA, not about the pictures. Arc was ported from Locomotive, whose
entire argument is restraint: one weight, no accent, hierarchy from white space. No amount of
character art rescues a world built on restraint, so the DNA was replaced rather than
decorated. Agence Foudre now, for its typographic language only.

| Surface | Before | After |
|---|---|---|
| Display face | Darker Grotesque 600, tracking -0.02em | **Anton**, ultra-black, tracking 0, caps per surface |
| Accent | none at all, by Locomotive's rule | **#ff2d1f**, on the live figure, the rules and the primary block, plus a charge gold that exists only inside an aura |
| A set landing | a flat red slide for 280ms | a cut: white flash, 36 speed lines thrown from the middle, an expanding charge ring, the red field, and the screen shaking under it |
| The character | cross fading between three stills | thrown into frame on a spring, with an energy field burning behind him: idling between sets, charging through the rest clock, white hot on the set |
| The title card | type on a flat field | the same type leaning 6 degrees, slammed in from above, over a charging figure |
| A button | an ink block | a hot red block that is pressed, not tapped |

**Why these effects and not a particle library.** Everything is transform and opacity on the
compositor, no filters and no layout, because this runs on a phone that has been in a gym bag
all day. The aura is two radial fields breathing out of phase with twelve embers; the crackle
is four SVG strokes on their own flicker clocks; the burst is one flash, one ring and
thirty-six lines. All of it is a few dozen divs, and all of it is neutralised by the
reduced-motion rule.

**What stayed.** The information architecture, every number, every coaching line and the
accessibility floor: no contrast failure and no horizontal overflow in Arc night, Arc
daylight, Carbon night or Sanctuary daylight, on Today or Programme.


## The box sweep (23 Nov 2026)

Arc's re-founding set a bar that the rest of the app had not been held to, so every screen was
audited from the DOM rather than from memory: boxes counted (an element over 90x56 carrying
both a border and a fill), grids counted, centred headings counted, and the largest type on
the screen recorded, in Arc at phone width.

| Screen | Boxes before | Boxes after | Page height before | After |
|---|---|---|---|---|
| Library | 40 | **0** | 17,422px | **4,368px** |
| Connected | 7 | **0** | 6,318px | 1,771px |
| Coach | 1 | **0** | 1,342px | 1,342px |
| Progress | 9 | **3** | 4,313px | 4,188px |
| Settings | 7 | **1** | 3,995px | 3,859px |
| Programme | 6 | **3** | 4,007px | 3,944px |

**What changed, by composition rather than by token.**

- **Panel**, the one container five screens stack four deep, stopped being a raised rounded
  box and became an editorial section: a hairline, the title at `--text-2xl` on the page's own
  ground, the content below it. That one change lifted Progress, Connected, Programme,
  Settings and the activity log at once.
- **The library** was the worst surface in the app: thirty-two filter chips stacked four rows
  deep before any content, then the results as bordered cards each carrying a thumbnail square
  and four badge chips. It is now one scrolling row of muscles with everything else behind a
  sheet, and a numbered index: hairline rows, the name at display size, the facts on one small
  line, and the image as a tall crop bleeding to the right edge. The page is a quarter of its
  old length.
- **Connected** was six cards, each with a status badge and, for every provider whose keys are
  not on this server, a red block reading "Add WHOOP_CLIENT_ID and secret". Six red blocks
  shouting a deployment detail at someone who wanted to connect a watch, and in Arc, where red
  means impact, it read as six failures. It is now one hairline row per provider with the
  brand colour as a bar, and the server's missing keys are said once, quietly, at the bottom.
- **The coach** stopped being a chat card and became the right-hand column of the screen, and
  its five starter questions stopped being five pills: they are sentences, and a sentence in a
  pill is a chip pretending to be a thought.

**Five hard-coded `text-[10px]` labels** were found on the way through, all below the token
scale's smallest step and all failing AA on the ground they sat on. They are `meta` now.

**Measured after:** 42 combinations of seven screens by six style-and-light pairs, no contrast
failure and no horizontal overflow anywhere, and no overflow at 360px either.

**Not touched on purpose:** Today's composition, which the owner signed off, and the session
player, which was rebuilt three times this week already.


## The characters actually animate (23 Nov 2026)

"I just don't want static images, I want the images to be animated."

Fair, and the distinction matters: everything before this moved a still around with springs
and auras, which is motion applied *to* a picture rather than a picture that moves. Three
hand-drawn-look cel clips are generated from the character's own frames, so he breathes and
gathers a red aura while he waits, shakes at the hardest point of a rep, and punches the air
when the set lands.

| Decision | Why |
|---|---|
| They are **panels**, not cut-outs | The clips keep the white ground they were drawn on and sit inside a hairline frame, because a bright cel panel inset into an ink page is the grammar this world imitates. Cutting them out needs alpha video, which Safari will not play without HEVC |
| The **still is the poster and the fallback** | Reduced motion, the second cast, a slow connection or a codec refusal all land on the frame that was already there |
| **16fps, 420px, no audio track** | 698KB became 71KB, and limited animation is what the reference era actually looked like. Three clips, 236KB in total, fetched only on the session screen in Arc |
| `play()` is **asked for on mount** | Autoplay is a request, not a guarantee; a throttled tab loads the first frame and stops |

## The rest of this pass

- **The cast doubled.** Two protagonists drawn across every state, picked from the profile the
  way the photography already is, so the figure on screen can be the member's own. Plus a
  fourth state, sitting on the bench with a towel while the clock runs, because that is what
  they are actually doing, and a mentor for the coach screen.
- **Today's session stopped being a card.** It bleeds past the gutter to the full width of the
  canvas with its title at `--text-4xl`, a hairline progress strip under it and the work as a
  ruled table. It is now the thing that dominates the screen, which it always should have been.
- **The week ahead** became an index, the same grammar as the library, the providers and the
  episodes. That was the last card grid on Today.
- **The timer sounds like the theme it is in.** Carbon reports with one clean 880Hz tone; Arc
  lands an impact, a low body hit under a bright metal clang; Sanctuary strikes a bowl, a warm
  fundamental with its fifth, left to decay. Synthesised, because three audio files would be
  150KB to be wrong on a phone speaker.
- **"World" became "theme" everywhere**, after the owner's note that nobody would understand a
  theme was being changed: in the nav, in Settings, on the picker and in every button label.
  Settings now shows the three themes rather than naming the current one in a sentence.

**Measured:** 54 combinations of nine screens by six theme-and-light pairs, no contrast failure
and no horizontal overflow anywhere.


## All three re-founded, and a responsive pass (23 Nov 2026)

Arc was rebuilt from its DNA and the gap showed: the other two were still carrying the systems
they were built on. Both are ported from a new reference now, and both dropped their display
face with it, because a redesign that keeps the same font has barely happened.

| | Carbon | Sanctuary |
|---|---|---|
| Was | Integrated Biosciences, bioluminescent laboratory | Structured, Renaissance gallery on putty |
| Now | **Apple iPhone 18 Pro**, midnight hardware gallery | **Brex**, white concrete with a single ember |
| Ground | `#16191a` to **`#000000`** | putty `#c4c3b6` to **`#ffffff`** |
| Display | Antonio condensed to **Sora** | Young Serif to **Familjen Grotesk** |
| Idea | the figure is a lit object on a plinth, not a readout | a concrete chapel, not a wall to hang things on |

**Her clips.** Both casts animate now: a looping charge, the strain at the hardest point of a
rep, the fist going up. Six clips, 548KB in total, Arc only, each with its state still as the
poster and the fallback.

**Responsive, properly measured.** Eleven screens by three themes by three widths, 360, 768 and
1440: **99 combinations, no horizontal overflow in any of them**, and the wide layouts are not
stretched phones (the gallery hero runs full bleed, the arch holds its axis, the nav becomes a
pill group). Contrast re-run after both palettes changed: 54 screen-and-theme combinations,
no failure.

## Session HUD, 23 Nov 2026

Four rows added after the owner's note: the rest clock disappeared when the next exercise was
opened, rest should read like a life bar charging in a game, the square character inset on the
right of the session band was a pasted image with no value, and a coach should appear in a
bottom corner after a set and then leave. The through-line he gave is the one that decides all
four: **the member is the hero in every world, not only in Arc.**

| Surface | Replicates | Measured target |
|---|---|---|
| **Rest dock** (all worlds) | Get Ripe's sticky bottom band (`cta-get-ripe/mobile.png`), carrying 8bitcn's health bar as its top edge (`components-21st-healthbar`) | Fixed above the tab strip at `4rem + safe-area`, full bleed, `border-t`. The charge rail **is** the dock's top edge, 10px. Clock at `--text-4xl` tabular on the right, label and state on the left. Collapsible to a 64px strip. Survives an exercise change: only skip, zero and restart clear it |
| **Charge rail** | 8bitcn health bar, retro variant (`components-21st-healthbar/desktop.png`): 1px frame, no radius anywhere, discrete cells with 2px gaps, label left and percentage right above it. Front-edge behaviour from Scrolltide's **Fuse** loader (`motion-scrolltide-fuse`), inverted: Fuse burns a jagged glowing front inward, this one drives it outward | Arc: 16 cells, `bg-charge`, leading cell flickers, embers off the front, white flash at full. Carbon: one 2px hairline with four ticks and a mono percentage, no glow. Sanctuary: 6px rail, bronze fill, leading edge breathing at 4s |
| **Session band** (Arc) | Manga page grammar, not a UI card: ink page, one white cel panel cut on a slant. Replaces the `aspect-square` inset the owner rejected | Full bleed `-mx-4`, `aspect-[21/9]`, panel on the right at 58% cut by a 12° `clip-path`, clip at `object-cover` bleeding all four panel edges, 2px charge stroke on the cut. Round count as the figure on the ink, speed lines behind it |
| **Coach callout** (all worlds) | Scrolltide **Live Patch** card's corner-dock behaviour (`motion-scrolltide-fuse` pack, library index), one-shot | Bottom-left, above the dock, auto-leaves at 4.5s, tap to dismiss, `aria-live="polite"`. Arc: the mentor rising out of the corner with a hard-edged speech panel. Carbon: a hairline instrument strip, volt caret, mono label. Sanctuary: a bronze-ruled line, no box |

## The session band, three worlds, 24 Nov 2026

Arc had this slot to itself; the owner asked for the other two to have it. The rule was that
neither may be Arc's composition recoloured, so each is built from its own world's reference,
measured live on the day.

| Surface | Replicates | Measured target |
|---|---|---|
| **Session band** (Carbon) | Apple's **"Get the highlights."** rail, `apple.com/iphone-18-pro` (`design/refs/dna-apple-hardware`) | Measured live: section header **32px/36px at 600**, plates clipped at a **28px radius** (= this world's `--radius-xl`), caption **17px/600 centred, white at 92%** over the plate. Ported: a plinth band in `surface` with the header line left and one quiet state right; one plate at 80% of the width with the next cut off by the right edge; the caption centred at the top over a `scrim-top`; a pager of this movement's sets below, the one in hand drawn as a capsule. **Deviation:** the reference's plates are portrait at 400×480 and a band inside a session screen cannot be 480 tall, so the plate is landscape at 112px. Everything else is the reference's |
| **Session band** (Sanctuary) | Brex's **standing band**, `brex.com` (`design/refs/dna-brex-concrete`) | Measured live: a full bleed band at **`rgb(243,243,247)`** - the exact value this world's `--kw-surface-2` already came from - **40px above, 16px below**, a centred statement, and a row of evenly spaced marks proving it. Ported: the statement is what has been kept today, set in Familjen Grotesk at `--text-2xl` with `--tracking-tightest`; the marks are three measured facts of this session, evenly spaced on the band's axis. **One is bronze and the other two are not**, which is this world's whole rule. **Deviation:** the marks are figures rather than logos, and there are three rather than twelve, because a phone band is not a logo wall |

## A set lands, in all three worlds, 24 Nov 2026

The owner asked for sound and animation the moment a set is logged, in every theme. Until now
only Arc answered a logged set at all; the other two changed a number, and nothing in the app
made a sound except the end of rest.

One reference supplies the grammar for all three, which is why they read as one app rather
than three: Scrolltide's **Match Strike**, a fireplace switch you light like a match. Its own
description names four phases - the head drags across the striker, sparks fly, a flame catches,
and the room warms - and each world takes a different phase rather than a recolour of the same
one.

| Surface | Replicates | Measured target |
|---|---|---|
| **Set landing** (Carbon) | Match Strike's **drag**, with the sparks and the flame left out (`design/refs/motion-scrolltide-matchstrike`). Readout behaviour from Scrolltide's **Relay** (`design/refs/motion-scrolltide-relay`): a groove that fills with a count under it, rather than a flash | A 1px volt head half the width of the figure row, dragging from off the left edge to off the right in **420ms** on `--ease-out-quart`, leaving nothing behind. The two numbers settle: `translateY(-3px)` at 30% back to 0 over 360ms. No full-screen element: in this world an instrument reports, it does not perform |
| **Set landing** (Arc) | Match Strike's **catch**: the moment the flame takes. Unchanged from the existing impact frame | White flash, 36 speed lines, expanding charge ring, Alarm Red field, 280 to 620ms, with the screen shaking at `arc-shake` and the figure struck at 1.06 |
| **Set landing** (Sanctuary) | Match Strike's **last** phase, the room warming, which in the reference is an amber wash around the object after the strike | A bronze gradient 192px tall off the bottom edge of the viewport at **30% gold** falling to nothing by 42%, rising 14% into place at 22% of the timeline and gone by 100%, over **1100ms**. Nothing flashes and no number moves. A 1px gold head drags under the figure on the same beat as Carbon's |
| **Set landing sound** (all worlds) | No gallery: synthesised from `packages/core/src/sound.ts`, where every tone is data and the limits are asserted in tests | Carbon: a 12ms 2.4kHz click, then 660Hz for 100ms. Arc: a 150→54Hz body under an 1760→880Hz edge, 160ms. Sanctuary: 330Hz with a quiet 495Hz above it, 260ms. The last set of a movement adds one note on top rather than a different sound. **Every landing is quieter and shorter than that world's rest chime**, asserted, because it fires twenty to thirty times a session |

## The landing, rebuilt kinetic, 22 Dec 2026

Path B. Every row is measured from `design/refs/dna-lamborghini` (live, 22 Dec) unless it says
otherwise. The "before" column is what the audit found.

| Section | Before | Replicates | Measured target |
|---|---|---|---|
| **Full-screen nav** | Static pill bar with a Start free button | navbar.gallery **full-screen** type, which is what Lamborghini actually runs: MENU beside a rule, overlay on open | The word mark left, MENU right, nothing over the footage. A 2px rule pinned to the top edge is filled by `scrollYProgress` as a detail of it, and is static at reduced motion |
| **Hero** | Spotlight photo, then a left column with a giant `8` and a chartreuse headline below it - two focal points fighting | Lamborghini hero: full-bleed footage of the thing **in motion**, headline left-set and **cropped by the viewport edge**, one hard-edged action, visible pause control | Headline **120px / 110px / wght 700 / wdth 100% / uppercase**, overflowing the right gutter by design. Action **72px tall, 24px padding, 0 radius**. Pause control bottom-right. One focal point: the headline. The `8 weeks` figure moves into the block band where it belongs |
| **The week** | Table on dark, column heads in tracked capitals | Kept - it is the best thing on the page. Column heads become **sentence-case 13px Geist**, not capitals | Same table, same data, 88-eyebrow purge applied |
| **The block** (signature) | Static bar chart, nine weeks, one highlighted | **Laocoon** (getlayers, free tier) - "a sculpture you orbit as you scroll". Ported: the object assembles as you travel it | Scroll-linked. Each week crossing the viewport adds a plate to the bar and widens the live figure's `font-stretch` from 76% to 100%. Poster frame is the LCP. Static at reduced motion |
| **How it decides** | Four numbered rows on dark, all equal weight | Lamborghini's **alternating band**: this one flips to the bone surface `#f2f0ec` | First light band on the page. 80px section gap, ink `#16191a`, hairline `#d6d2ca`. The contrast with the dark bands either side is the pacing |
| **The statement** | Big type left, photo right, then a 3-up stat row with "every" as a stat | Kept the type/photo split; the 3-up row is **deleted** - "every" is a word doing a number's job | Two measured facts inline in the paragraph, not three cards |
| **Footer** | Typographic, giant wordmark, link columns | footer.design **dark** + a pillar-12 **Hairline figure**: the plate-maths drawn as a line figure | The figure is the product's own mechanism (`platesPerSide`), pointer-reactive on desktop, static on touch and at reduced motion |

## The app screens, 22 Dec 2026

The landing was the first half. These are the fourteen routes behind the login, and the
reference for them is **not** a marketing gallery - pillar 11, Astryx's dashboard template
(`design/refs/appscreens-astryx`), which is the anatomy of a working screen.

| Surface | Before | Replicates | Measured target |
|---|---|---|---|
| **Every label in the app** | `meta` and `eyebrow` were identical - mono, uppercase, `letter-spacing: 0.08em` (0.14em in Arc) - at **158 call sites** | Astryx sets every label in its dashboard sentence case, small and quiet, in the text face: "Active users", "Monthly Visitors", "Last 30 days vs Previous" | 13px / 1.25 / `letter-spacing: 0` / `text-transform: none` / `--font-sans`, changed **once at the token** rather than at 158 call sites. 23 further sites applied `tracking-label` inline and were swept separately |
| **Uppercase, where it survives** | Everywhere, at every size | — | Display-face **titles** only. The rule is the job the type is doing, not its size: Arc's title cards and coach callouts keep their caps because that is a manga panel's grammar and the owner kept that world; labels lose them everywhere |
| **The week's load** (Today head) | Figure, unit, and a sentence of comparison | Astryx's statistic anatomy: **label, figure, delta with direction, sparkline over a stated period** | The sentence stays and gains the shape: a sparkline of the account's own `weeklyTonnage`, last 12 ISO weeks. It renders **only when two or more real weeks exist** - a sparkline is a claim about history and the Floor forbids inventing one |
| **The session player** | Pill keypad, large targets, one accent | Deliberately **not** restyled | The concept's hard rule: no motion may cost a tap, delay a number or move a touch target. The in-gym screen keeps its radius, its targets and its behaviour exactly |

## Nutrition and Coach, 22 Dec 2026

Both already carried the label purge. What they needed was not styling - it was removing
something. Astryx's dashboard (pillar 11) states each quantity **once**, in the place you can
act on it, and its labels carry information the heading does not.

| Surface | Before | Change | Why |
|---|---|---|---|
| **Nutrition** | "Where today stands." with macro rings, stating calories and the three macros against target - directly above "Today's log", stating calories and the three macros against target | The rings section is **deleted**, and `macro-rings.tsx` with it. The reasoning behind the targets moves into the log's own disclosure | Two readings of the same four numbers, stacked, in two treatments. The log keeps them because the log is the surface you change them on. `design/AUDIT.md` sign 3: nothing dominates, so nothing is the answer |
| **Coach** | Label "This week, read back" directly above the title "Your week, read back." | The label carries **when the letter was written**, or says plainly there is not one yet | A label echoing its own heading is the eyebrow habit wearing a sentence. A label either carries what the title does not, or it should not be on the screen |
