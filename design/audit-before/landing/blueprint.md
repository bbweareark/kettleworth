# Blueprint: BEFORE / kettleworth landing

Source: http://localhost:3100/
Title: Kettleworth

## Type
Fonts by usage: geist (147), sora (45), geistMono (29)
- h1: geistMono 11px/13.2px w400 ls 0.88px uppercase "YOUR FIRST BLOCK"
- h2: sora 36px/41.4px w400 ls -0.54px  "This is the week. Nothing else is."
- h3: sora 27px/32.4px w400 ls -0.405px  "It reads the set you just logged"
- body: geistMono 11px/13.2px w400 ls 0.88px uppercase "ADAPTIVE STRENGTH TRAINING"
- link: geist 15px/21px w400 ls normal  "Method"

## Colour
Ground: body rgb(0, 0, 0) / html rgb(0, 0, 0)
Ranked (role colour count):
- border rgb(51, 51, 54)  x217
- fg rgb(245, 245, 247)  x128
- fg rgb(134, 134, 139)  x65
- fg rgb(180, 180, 186)  x21
- bg oklab(0.621656 0.00209722 -0.00711751 / 0.35)  x6
- bg rgb(204, 255, 26)  x5
- fg rgb(204, 255, 26)  x4
- border rgb(110, 110, 115)  x4
- fg rgb(22, 25, 26)  x3
- bg oklab(0.163757 0.00000747293 0.00000327826 / 0.9)  x2
- bg rgb(51, 51, 54)  x2
- bg rgb(110, 110, 115)  x1

## Layout
Page height 3762px. Container max-widths: 1200px (9), 698.802px (6), 616.59px (2), 534.378px (1). Base font 16px.
Radius ramp: 9999px (7), 18px (1)
Shadows: none

## Sections (top → bottom)
1. y=0 h=951 pad 0px/0px bg rgba(0, 0, 0, 0) maxW none · "YOUR FIRST BLOCK" · flex none gap 8px (2 children) · media 1
2. y=951 h=511 pad 56px/0px bg rgba(0, 0, 0, 0) maxW 1200px · "This is the week. Nothing else is." · flex none gap 4px 24px (2 children) · media 0
3. y=1518 h=343 pad 0px/0px bg rgba(0, 0, 0, 0) maxW none · flex none gap normal (2 children) · media 0
4. y=1519 h=341 pad 56px/56px bg rgba(0, 0, 0, 0) maxW 1200px · flex none gap normal (2 children) · media 0
5. y=1860 h=653 pad 56px/56px bg rgba(0, 0, 0, 0) maxW 1200px · "HOW IT DECIDES" · grid 64px 320px 704px gap 8px 32px (3 children) · media 0
6. y=2514 h=589 pad 0px/0px bg rgba(0, 0, 0, 0) maxW none · grid 704px 416px gap 32px (2 children) · media 1
7. y=2515 h=588 pad 56px/56px bg rgba(0, 0, 0, 0) maxW 1200px · grid 224px 224px 224px gap 16px (3 children) · media 1
8. y=3103 h=287 pad 56px/56px bg rgba(0, 0, 0, 0) maxW 1200px · "Twenty questions, then an eight-week block." · grid 786.359px 333.641px gap 32px (2 children) · media 0
9. y=3447 h=315 pad 0px/0px bg rgba(0, 0, 0, 0) maxW none · flex none gap 40px (2 children) · media 1

## Navigation
position static, height 58px, bg rgba(0, 0, 0, 0), backdrop none, border 0px solid rgb(51, 51, 54), shadow none
6 links: Method · Library · Start free · Sign in · Privacy · Terms
CTAs in nav: 0 []
link style: geist 15px w400 ls normal none
after 900px scroll: height 58px, bg rgba(0, 0, 0, 0), backdrop none, shadow none, top 2661

## Buttons (distinct styles, by frequency)
- "Start free" x3: bg rgb(204, 255, 26), fg rgb(22, 25, 26), border 0px solid rgb(51, 51, 54), radius 9999px, h 40px, pad 0px 16px, geist 15px w500 ls normal , shadow none
- "kettleworth" x2: bg oklab(0.163757 0.00000747293 0.00000327826 / 0.9), fg rgb(245, 245, 247), border 1px solid rgb(51, 51, 54), radius 9999px, h 44px, pad 0px 16px 0px 14px, geist 16px w400 ls normal , shadow none
- "Browse the library" x2: bg rgba(0, 0, 0, 0), fg rgb(245, 245, 247), border 1px solid rgb(110, 110, 115), radius 9999px, h 56px, pad 0px 32px, geist 17px w500 ls normal , shadow none

## Imagery
4 images/videos; 0 large SVGs; 1 gradient surfaces; 0 blur blobs
- picture 1440x600 (2.40) radius 0px fit fill frame rgba(0, 0, 0, 0)  
- img 1440x600 (2.40) radius 0px fit cover frame rgba(0, 0, 0, 0)  
- picture 416x416 (1.00) radius 0px fit fill frame rgba(0, 0, 0, 0)  
- img 416x416 (1.00) radius 18px fit cover frame rgba(0, 0, 0, 0)  "Chalked hands gripping a loaded barbell"

## Cards
0 card-like surfaces

## Footer
h 315px, bg rgba(0, 0, 0, 0), pad 0px/0px, border-top 0px solid rgb(51, 51, 54)
6 columns (64.9844px 64.9844px 64.9844px), 6 links
largest text: "kettleworth" sora 52px w400 rgb(245, 245, 247)

## Motion
libs: framer, motion, three; transitions 15, animations 0, transforms 1, sticky 0, video 0, canvas 0, scroll-behavior auto

## Mobile nav (390px)
height 92px, menu button false, visible: Method · Library · Start free · Sign in · Privacy · Terms
