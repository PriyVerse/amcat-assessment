# Reference Analysis — Assessment Platform (Stage 1)

This document catalogs every file in `/reference` as inspected on 23 Aug 2026. Observations are limited to what the images show. Functionality that is not visible is marked **not evidenced** rather than invented.

---

## 1. Reference image inventory

| File | Dimensions | Mode | Apparent subject |
|------|------------|------|------------------|
| `SHL logo.png` | 500×500 | RGBA | Square brand mark: “SHL” + lime-green period |
| `initial_login_pg.png` | 2559×1386 | RGBA | Full login page (highest-resolution UI capture) |
| `question-mcq.png` | 1536×1152 | RGB | Verbal fill-in-the-blanks MCQ; one option selected |
| `question-mcq1.png` | 1536×1152 | RGB | Vocabulary synonym MCQ; no selection visible |
| `question-palette.png` | 1536×1152 | RGB | Technical MCQ (graphs); unanswered; header utilities more complete |
| `question-aptitude.png` | 1536×1152 | RGB | Data-sufficiency / logical aptitude; 5 options; unanswered |
| `question-aptitude2.png` | 1536×1152 | RGB | Quantitative combinatorics MCQ; one option selected |
| `question-aptitude3.png` | 1536×1152 | RGB | CS/algorithm MCQ (binary search); unanswered |
| `question-verbal.png` | 1536×1152 | RGB | Reading comprehension: passage + question + options |
| `question-verbal.3_right_half.png` | 1536×1152 | RGB | RC layout with question palette + Submit Answer |
| `coding-screen.png` | 1536×1152 | RGB | Coding problem statement + editor (wide problem pane) |
| `coding-editor.png` | 1536×1152 | RGB | Close-up of editor, language dropdown, palette 1–2, SOLUTION |

All question/coding captures except the login page are **photographs of a laptop screen** (browser chrome, glare, and Windows taskbar often visible). Pixel-perfect extraction of colors is therefore approximate.

**Not present in `/reference`:** dedicated landing/start screen, dedicated instructions screen, section-transition screen, submit-confirmation dialog, result/score screen, expanded coding test-case/output console, mark-for-review legend, unanswered-vs-marked palette colors other than solid green.

---

## 2. Which images belong to which section

### Branding
- `SHL logo.png` — application logo asset (square, do not stretch).

### Authentication
- `initial_login_pg.png` — **Login screen** (only pre-assessment page in the set).

### Verbal / English (MCQ, no passage)
- `question-mcq.png` — sentence completion; **selected option**.
- `question-mcq1.png` — synonym (“TRANQUIL”); **unanswered**.

### Verbal / Reading comprehension
- `question-verbal.png` — passage (left) + question/options (right); palette not visible in frame.
- `question-verbal.3_right_half.png` — passage + question/options + **right question palette** + **SUBMIT ANSWER**.

### Aptitude / quantitative / CS reasoning (same MCQ chrome, different stems)
- `question-aptitude.png` — data sufficiency; **5 option cards**.
- `question-aptitude2.png` — circular permutations; **selected option**.
- `question-aptitude3.png` — binary search; question text in a slightly stronger gray rounded panel.

### Technical MCQ
- `question-palette.png` — bipartite-graph theory; filename suggests palette but **no numbered palette is visible in this frame**. Treat as another **unanswered MCQ** state with a fuller header.

### Coding
- `coding-screen.png` — problem narrative (Input / Output / Constraints) + editor with Python template.
- `coding-editor.png` — editor chrome: “Code saved”, language “Python (3.7)”, tips/help/exit, questions 1–2, bottom chevron, **SOLUTION** button.

### Mapping to requested catalog items

| Requested item | Evidence |
|----------------|----------|
| Login screen | `initial_login_pg.png` |
| Landing/start screen | **Not evidenced** |
| Instructions screen | **Not evidenced** as a standalone page |
| Assessment header | All question + coding screens |
| Timer | All in-assessment screens |
| Section navigation | **Not evidenced** (no section tabs/labels in frames) |
| Question navigation | Palette in `question-verbal.3_right_half.png` and `coding-editor.png`; prev/next **not evidenced** |
| Question palette | `question-verbal.3_right_half.png` (6–15, all green); `coding-editor.png` (1–2, 2 darker/active) |
| MCQ unanswered | `question-mcq1.png`, `question-palette.png`, `question-aptitude.png`, `question-aptitude3.png` |
| MCQ selected | `question-mcq.png`, `question-aptitude2.png` |
| Mark-for-review / answered+marked | **Not evidenced** |
| Section transition | **Not evidenced** |
| Submit confirmation | **Not evidenced** (only “SUBMIT ANSWER” CTA) |
| Result/completion | **Not evidenced** |
| Coding screen / editor | `coding-screen.png`, `coding-editor.png` |
| Coding test cases / output | **Not evidenced** (bottom chevron implies a collapsed panel only) |

**Discovered content types (from stems, not from named section chrome):**
1. Sentence completion / grammar
2. Vocabulary synonym
3. Reading comprehension (passage + item)
4. Data sufficiency
5. Quantitative aptitude
6. Computer-science / programming theory MCQ
7. Timed coding problem (Python 3.7 template)

There is **no screenshot evidence** of a named section switcher (e.g. “Verbal | Aptitude | Coding”). Those labels are inferred only from filenames and question content.

---

## 3. Common components

Seen across in-assessment screens:

1. **Top header bar** — full width, light gray/white, thin bottom border.
2. **Logo** — top-left, “SHL” wordmark with green period (`SHL logo.png` is the supplied asset; on-screen wordmark is smaller and sits in the header).
3. **Timer pill** — rounded rectangle / capsule, light gray fill, dark digits, often with a space around the colon (`17 : 30`, `28 : 40`, `34 : 50`) or compact (`10:58`, `09:50`, `09:44`, `05:40`, `42:54`). Position: header, toward center-right or center.
4. **Utility cluster (top-right)** — combinations of: fullscreen (four corners), Help (circle + “Help” text in some frames), Exit (door/arrow), hamburger menu, eye/status icon (verbal right-half only).
5. **Light page background** — off-white / very light gray (`#F5F5F5`–`#F8F9FA` range).
6. **Sans-serif UI type** for chrome, instructions, options.
7. **Thin gray dividers** — header vs body; question column vs options column.

Login-only:

8. **White top nav** with logo left and **language dropdown** (“English (US)”) right.
9. **Centered white login card** with title, two fields, primary button.

---

## 4. Section-specific components

### Login
- Full-bleed photographic background with **teal/cool overlay**.
- Card: title “Login”, placeholder “Username”, placeholder “Password”, crossed-eye toggle on password, uppercase “LOGIN” button (bright sky-blue / teal, full width of card).

### Standard MCQ (verbal short, aptitude, technical)
- **Instruction line** — bold, dark teal/blue-gray (examples: “Choose the correct option.”, “Select the correct option that fills the blank(s)…”, “Select the word or phrase which best expresses the meaning of the given word.”).
- **Stem** — regular weight, dark gray; short stems (e.g. “TRANQUIL”) may be larger/bolder/all-caps.
- **Right “Options” column** — heading “Options” (sentence case in most MCQ frames).
- **Option cards** — full-width stacked rectangles, rounded corners, white (or very light gray) fill, thin border or faint shadow. No radio dots visible in most frames; the **whole card is the hit target**.
- **Selected card** — light blue / light cyan fill; text remains dark. No checkmark evidenced.
- **Variable option count** — 4 in most verbal/CS items; **5** in data-sufficiency and combinatorics.

### Reading comprehension
- **Left pane:** multi-paragraph passage, independently scrollable; one frame uses a more serif-like body; another uses sans-serif.
- **Center pane:** instruction (“Select the correct answer option based on the passage.”), question heading, **“OPTIONS” in all-caps teal**, option cards.
- **Right palette** (one frame only): numbered circles, up/down chevrons.
- **Footer CTA:** green **SUBMIT ANSWER** (all caps), bottom-right.

### Coding
- **Left:** “Question” title; language note (Python 3.7); narrative; Objective; **Input / Output / Constraints** headings.
- **Right editor:** line numbers, monospace, syntax colors (blue keywords, comments, strings), starter `def` template, `main()`.
- **Editor chrome:** “Code saved” chip; “Show tips”; Help; Exit; language dropdown **Python (3.7)**; small toolbar icons.
- **Right-edge mini palette:** circles “1” and “2”; “2” darker = current.
- **Bottom:** centered **up chevron** (collapsed panel); **SOLUTION** button bottom-right.

---

## 5. Page / layout structure

### Login
```
┌─────────────────────────────────────────────┐
│ SHL logo                        [English ▾] │  white header
├─────────────────────────────────────────────┤
│                                             │
│              ┌─────────────────┐            │  teal-tinted photo
│              │     Login       │            │
│              │  [ Username ]   │            │
│              │  [ Password 👁] │            │
│              │  [   LOGIN    ] │            │
│              └─────────────────┘            │
└─────────────────────────────────────────────┘
```

### Standard MCQ
```
┌──────────────────────────────────────────────┐
│ SHL     [  MM : SS  ]     ⛶  Help  ☰ …      │
├──────────────────────────┬───────────────────┤
│ Instruction (bold teal)  │ Options           │
│                          │ ┌───────────────┐ │
│ Question stem            │ │ option        │ │
│                          │ └───────────────┘ │
│                          │ ┌───────────────┐ │
│                          │ │ selected (blu)│ │
│                          │ └───────────────┘ │
│ ~60–70%                  │ ~30–40%           │
└──────────────────────────┴───────────────────┘
```

Bottom navigation (Previous / Next) is **off-frame in every MCQ photo**. Do not claim it exists from these images.

### Reading comprehension (palette visible)
```
┌─────────────────────────────────────────────────────┐
│              [  MM:SS  ]           ⛶ Help 👁 ☰      │
├──────────────┬─────────────────────┬────────────────┤
│ Passage      │ Instruction         │ ▲              │
│ (scroll)     │ Question            │ ⑥ ⑦ … ⑮ green │
│              │ OPTIONS             │ ▼              │
│ ~30%         │ option cards        │                │
│              │                     │                │
│              │        [SUBMIT ANSWER]               │
└──────────────┴─────────────────────┴────────────────┘
```

Approximate widths from `question-verbal.3_right_half.png`: passage ~30% of content, question column dominant, palette a **narrow strip**.

### Coding
```
┌─────────────────────────────────────────────────────┐
│ SHL                              [  MM:SS  ]        │
├────────────────────────────┬──────────────┬─────────┤
│ Question / spec            │ Code saved   │ 1  2    │
│ Input / Output / Constraints│ Python 3.7  │         │
│                            │ editor       │         │
│ ~60–70% (coding-screen)    │ ~30–35%      │ strip   │
│                            │    ∧  [SOLUTION]       │
└────────────────────────────┴──────────────┴─────────┘
```

`coding-editor.png` is a **close crop** of the editor; the problem pane is mostly out of frame, so editor can occupy a larger share in that crop. Implement the **coding-screen** split as the default coding layout.

---

## 6. Typography observations

| Role | Observation |
|------|-------------|
| Login title | Bold, dark gray, centered, sentence case “Login” |
| Login button | Bold, **uppercase**, white on teal/sky button |
| Header logo | Compact wordmark; green period after L |
| Timer digits | Tabular / near-monospace; colon often spaced |
| MCQ instruction | Bold; dark teal/navy, not black |
| MCQ stem | Regular; dark gray; wrapping left-aligned |
| Short vocab stem | Larger, bolder, uppercase (TRANQUIL) |
| Options heading | Small; either “Options” or all-caps “OPTIONS” (RC) |
| Option text | Sans-serif, left-aligned (most); some technical options **centered** (`question-palette.png`) |
| RC passage | Longer line length; one capture looks more serif |
| Coding body | Sans-serif; section titles **Input/Output/Constraints** bold |
| Code | Monospace; typical light-theme highlighting |

No evidence of custom webfont names. A system / Inter / Roboto-like grotesque is appropriate.

---

## 7. Colors

Approximate, from descriptions and typical SHL-adjacent UI (screens are photos — treat as **targets**, not hex-locked brand specs).

| Token | Approx. | Where |
|-------|---------|--------|
| Logo glyph gray | `#4A4A4A` | `SHL logo.png` |
| Logo period | `#8CC63F` | `SHL logo.png` |
| Login overlay | Cool teal over photography | Login |
| Login button | Bright sky-blue / teal | LOGIN |
| Page gray | `#F3F4F6`–`#F8F9FA` | Assessment body |
| Surface | `#FFFFFF` | Cards, options, login card |
| Hairline | `#E0E0E0` / `#E5E7EB` | Dividers, option borders |
| Text primary | `#333333` / charcoal | Stems, options |
| Text muted | `#777777` | Some “Options” labels |
| Instruction / OPTIONS | Dark teal / medium blue | Instructions, RC label |
| Option selected fill | Light desaturated blue | Selected MCQ |
| Palette answered | Solid green, white numerals | RC palette 6–15 |
| Palette current (coding) | Darker fill on “2” | Coding mini-palette |
| Submit / SOLUTION | Green fill, white uppercase | RC footer; coding (SOLUTION color not strongly described — treat as prominent primary; RC submit is clearly green) |
| Header | White to light gray | All |

**Do not** treat AMCAT URL chrome (`amcatcampus.aspiringminds.com`) as an asset to reproduce in the prototype UI.

---

## 8. Spacing

- Login card: uniform vertical gap between title, fields, and button; generous inner padding; fields full width of card.
- Assessment: large padding around question text; options stacked with a consistent gap; option inner padding generous (text not flush to card edges).
- Header: logo inset from left; utilities inset from right; timer not flush to either edge.
- RC: whitespace between instruction, question, OPTIONS label, and cards.
- Coding: vertical rhythm between Input / Output / Constraints blocks; editor has a left gutter for line numbers.

---

## 9. Dimensions / proportions

- Logo file: **500×500**, square. Display in header at a **small square or slightly wide crop of the wordmark** without stretching.
- Login capture: ~16:9 desktop.
- Assessment photos: 1536×1152 (4:3 photos of 16:9 laptop screens) — UI is **desktop-first**, ~1280+ CSS px wide.
- MCQ split: question **~60–70%** / options **~30–40%**.
- RC: passage **~30%**, question column remainder minus a **narrow palette (~48–64px)**.
- Coding (`coding-screen.png`): problem **~65–70%** / editor **~30–35%**.
- Timer pill: compact height (~32–40px), horizontal padding, fully rounded or large radius.
- Option cards: height grows with wrapped text; min height roughly one–two lines; corner radius moderate (not pills).
- Palette circles: equal diameter, stacked; enough size for two-digit numbers (6–15).

---

## 10. Navigation behavior inferred from screenshots

**Evidenced:**
- Header utilities: fullscreen, help, and in some frames exit and hamburger.
- RC: numbered palette with **scroll chevrons**; jumping by number is implied by a vertical list of question indices.
- RC: **SUBMIT ANSWER** is a distinct action (cursor over the button in one photo).
- Coding: questions **1** and **2** on the right edge; **2** appears current.
- Login: language selector in header (no open menu captured).

**Not evidenced:**
- Previous / Next / Skip / Clear / Mark for review.
- Section tabs or a section list.
- Whether selecting an option auto-advances.
- What hamburger / eye / Exit actually open.
- Whether SUBMIT ANSWER advances the item or submits the whole test.

---

## 11. Timer behavior inferred from screenshots

**Evidenced:**
- Always visible in the assessment header during questions and coding.
- Displays minutes and seconds only (no hours in these frames).
- Values captured: `17:30`, `10:58`, `28:40`, `09:50`, `34:50`, `09:44`, `05:40`, `42:54` — consistent with **per-section or remaining-time** countdowns, but **which clock it is cannot be proven**.
- Visual: light gray pill, dark digits; colon sometimes padded with spaces.

**Not evidenced:**
- Warning color when time is low.
- What happens at 00:00.
- Pause, hide, or per-question timers.
- Different timers for coding vs MCQ (format is the same component).

---

## 12. Question state behavior

| State | Visual evidence |
|-------|-----------------|
| Unanswered MCQ | White/gray option cards, equal treatment |
| Selected MCQ | One card light-blue background |
| RC unanswered | White option cards; palette still all green in the only palette shot (see ambiguity) |
| Palette “completed” | Solid green circles, white numbers (6–15) |
| Palette current (coding) | Darker circle on question 2 vs 1 |
| Marked for review | **No unique color/icon evidenced** |
| Answered + marked | **Not evidenced** |

The RC palette showing **every visible number green** while options look unselected is a **contradiction / crop issue** — do not conclude that green means “current unanswered”. Safer reading: green = answered **or** visited; the item on screen may be a different index than 6–15, or selection fill is too subtle in the photo.

---

## 13. Coding interface observations

- Split view: specification vs editor; independent scroll implied (scrollbar between panes on `coding-screen.png`).
- Language shown: **Python 3.7** (dropdown on editor crop; note in problem pane on full coding screen).
- Editor is a **full IDE-like pane**: line numbers, indent guides, syntax highlight, cursor, template function `noOfProducts` + `main`.
- Autosave feedback: **“Code saved”** chip.
- **Show tips**, Help, Exit at editor/header level.
- Collapsed bottom region (chevron up) — likely console/tests; **contents not shown**.
- **SOLUTION** control bottom-right — label only; no open panel shown.
- Mini question index **1 / 2** on the far right.

No evidence of custom test-case tables, compile output, or run/submit status besides “Code saved”.

---

## 14. Responsive assumptions

All captures are **landscape laptop**. No tablet/phone frames exist.

**Assumptions (not evidenced — for implementation only):**
- Desktop: keep two/three column splits as in screenshots.
- Narrow viewports: stack question above options; stack passage above question; stack problem above editor. Palette may become a horizontal strip. This is a practical fallback, not a documented SHL breakpoint.

---

## 15. Areas where screenshots are ambiguous

1. **No start, instructions, submit-confirm, or results pages** — those shells in Stage 1 are structural placeholders using the same header/type/color language, not pixel copies.
2. **Section navigation** — filenames imply Verbal / Aptitude / Coding; UI does not show section chrome.
3. **`question-palette.png` does not show a palette** — name vs content mismatch.
4. **Bottom of MCQ screens cropped** — navigation buttons unknown.
5. **Header icon set varies** between photos (sometimes Help+label, sometimes Exit+hamburger, sometimes eye).
6. **Timer colon spacing** inconsistent across photos.
7. **Option alignment** mixed (left vs centered on technical MCQ).
8. **RC palette all green** vs unanswered-looking options.
9. **Passage typeface** inconsistent between verbal screenshots.
10. **Coding pane proportions** differ between wide shot and editor crop.
11. **Login background** is a real photograph — **must not be copied as a proprietary asset**; recreate with original photography-free treatment (gradient / original illustration).
12. **SOLUTION vs SUBMIT ANSWER** — different labels; relationship unknown.
13. **Language dropdown** on login — closed state only.
14. **Password field** — show/hide icon present; no filled-password state captured.

---

## Implementation notes for Stage 1 (visual only)

- Use `SHL logo.png` as-is (aspect ratio 1:1).
- Reproduce **login**, **MCQ shell**, **RC shell**, **coding shell** from evidence.
- Add **instruction start**, **submit confirm**, and **completion** as clearly **inferred shells** matching tokens above.
- Do not implement scoring, auth, timers that expire, or persistence beyond static mock visuals.
