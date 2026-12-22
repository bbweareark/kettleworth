# Blueprint: app screens / Astryx templates

Source: https://astryx.atmeta.com/templates
Title: Templates · Astryx

## Type
Fonts by usage: Figtree (4261), ui-monospace (131), Anton (1)
- h1: Figtree 42px/52.0002px w600 ls normal  "Templates"
- h2: Figtree 20px/28px w600 ls normal  "Overview"
- h3: Figtree 17px/24.0006px w600 ls normal  "AI Chat Conversation"
- link: Figtree 14px/20.0004px w400 ls normal  ""

## Colour
Ground: body rgba(0, 0, 0, 0) / html rgba(0, 0, 0, 0)
Ranked (role colour count):
- fg rgb(0, 0, 0)  x2357
- border rgb(0, 0, 0)  x2264
- fg rgb(255, 255, 255)  x725
- border rgb(255, 255, 255)  x724
- fg rgb(21, 17, 12)  x449
- border rgb(21, 17, 12)  x396
- fg rgb(71, 71, 71)  x381
- border rgb(71, 71, 71)  x378
- bg rgb(255, 255, 255)  x232
- fg rgb(106, 106, 106)  x189
- border rgb(106, 106, 106)  x183
- bg rgba(223, 226, 229, 0.2)  x106
- fg rgb(17, 17, 17)  x74
- border rgb(17, 17, 17)  x74
- border rgb(212, 212, 212)  x58
- fg rgb(27, 27, 27)  x56
- border rgb(27, 27, 27)  x55
- border rgba(5, 54, 89, 0.098)  x53
- bg color(srgb 0 0 0 / 0.78)  x53
- fg rgb(47, 125, 51)  x48

## Layout
Page height 6015px. Container max-widths: 680px (22), max(80%, 280px) (12), 800px (2), 1200px (2). Base font 16px.
Radius ramp: 9999px (217), 16px (166), 10px (160), 12px (61), 6px (52), 28px (14)
Shadows: rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px | oklch(0 0 0 / 0.05) 0px 2px 4px 0px, oklch(0 0 0 / 0.1) 0px 4px 8px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 1px inset | rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0 0 0 / 0.05) 0px 2px 4px 0px, oklch(0 0 0 / 0.1) 0px 4px 12px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 1px inset | rgba(0, 0, 0, 0) 0px 0px 0px 0px, oklch(0 0 0 / 0.1) 0px 4px 6px 0px, oklch(0 0 0 / 0.15) 0px 12px 24px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 1px inset | rgba(0, 0, 0, 0.08) 0px 0px 0px 1px inset

## Sections (top → bottom)
1. y=96 h=5686 pad 24px/24px bg rgb(255, 255, 255) maxW none · "Templates" · flex none gap 40px (2 children) · media 274
2. y=315 h=261 pad 24px/24px bg rgba(0, 0, 0, 0) maxW none · "JWT Token Refresh: Design & Rollout" · media 0
3. y=602 h=279 pad 0px/0px bg rgb(255, 255, 255) maxW none · "Canvas editor" · media 110
4. y=616 h=265 pad 0px/0px bg rgb(241, 241, 241) maxW none · "A WEEKEND IN SALZBURG" · media 8
5. y=783 h=194 pad 12px/12px bg rgb(255, 255, 255) maxW none · media 36
6. y=662 h=209 pad 0px/0px bg rgba(0, 0, 0, 0) maxW none · media 1
7. y=907 h=574 pad 24px/24px bg rgba(0, 0, 0, 0) maxW none · "Payment Request" · media 20

## Navigation
position sticky, height 48px, bg rgba(0, 0, 0, 0), backdrop none, border 0px solid rgb(21, 17, 12), shadow none
11 links:  · Docs · Components · Templates · Themes · Playground ·  ·  ·  · 
CTAs in nav: 1 [{"text":"Get started","bg":"rgb(21, 17, 12)","color":"rgb(255, 255, 255)","radius":"9999px","height":32}]
link style: Figtree 14px w400 ls normal none
after 900px scroll: height 48px, bg rgba(0, 0, 0, 0), backdrop none, shadow none, top 0

## Buttons (distinct styles, by frequency)
- "Preview" x106: bg rgba(223, 226, 229, 0.2), fg rgb(255, 255, 255), border 0px none rgb(255, 255, 255), radius 9999px, h 32px, pad 8px 12px, Figtree 14px w500 ls normal , shadow none
- "Dashboard" x10: bg rgba(0, 0, 0, 0), fg rgb(21, 17, 12), border 0px none rgb(21, 17, 12), radius 9999px, h 32px, pad 8px 12px, Figtree 14px w500 ls normal , shadow none
- "Docs" x4: bg rgba(0, 0, 0, 0), fg rgb(68, 85, 100), border 0px solid rgb(68, 85, 100), radius 12px, h 32px, pad 6px 12px, Figtree 14px w400 ls normal , shadow none
- "" x1: bg rgba(0, 0, 0, 0), fg rgb(21, 17, 12), border 0px none rgb(21, 17, 12), radius 12px, h 32px, pad 0px 8px, Figtree 14px w400 ls normal , shadow none
- "Templates" x1: bg rgba(0, 0, 0, 0), fg rgb(21, 17, 12), border 0px solid rgb(21, 17, 12), radius 12px, h 32px, pad 6px 12px, Figtree 14px w600 ls normal , shadow none
- "Get started" x1: bg rgb(21, 17, 12), fg rgb(255, 255, 255), border 0px none rgb(255, 255, 255), radius 9999px, h 32px, pad 8px 12px, Figtree 14px w500 ls normal , shadow none
- "All" x1: bg rgba(5, 54, 89, 0.098), fg rgb(21, 17, 12), border 0px none rgb(21, 17, 12), radius 9999px, h 32px, pad 8px 12px, Figtree 14px w500 ls normal , shadow none

## Inputs
h 6px, bg rgba(0, 0, 0, 0), border 0px none rgb(0, 0, 0), radius 0px, pad 0px, 14px, shadow none

## Imagery
2 images/videos; 9 large SVGs; 4 gradient surfaces; 0 blur blobs
- img 134x238 (0.56) radius 0px fit cover frame rgba(0, 0, 0, 0)  "The Salzach river and old town rooftops at dusk"
- img 372x209 (1.78) radius 0px fit cover frame rgba(0, 0, 0, 0)  "A bright, colorful lifestyle scene"

## Cards
62 card-like surfaces · sample: bg rgb(255, 255, 255), border 1px solid rgba(5, 54, 89, 0.098), radius 16px, shadow rgba(0, 0, 0, 0) 0px 0px 0px 0px, rgba(0, 0, 0, 0) 0px 0px 0px 0px, pad 0px

## Footer
h 233px, bg rgb(255, 255, 255), pad 0px/0px, border-top 0px solid rgb(21, 17, 12)
12 columns (none), 21 links
largest text: "" Figtree 16px w500 rgb(21, 17, 12)

## Motion
libs: none detected; transitions 495, animations 1, transforms 252, sticky 6, video 0, canvas 0, scroll-behavior auto

## Mobile nav (390px)
height 48px, menu button true, visible: A · Search · Switch to dark mode · Community · GitHub · Get started · Open menu
