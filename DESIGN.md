---
version: alpha
name: JERAT Papua
description: Emerald, much white, plain shapes and clear words. Photos and hand-painted edges on the public site; calm, light screens in staff applications.
colors:
  primary: "#007a55"
  primary-hover: "#006045"
  on-primary: "#ffffff"
  accent: "#009966"
  gradient-from: "#007a55"
  gradient-to: "#016630"
  mint: "#ecfdf5"
  mint-strong: "#d0fae5"
  sand: "#f5ecd9"
  surface: "#ffffff"
  surface-app: "#fafafa"
  surface-quiet: "#f5f5f5"
  text: "#171717"
  text-body: "#404040"
  text-secondary: "#525252"
  text-meta: "#737373"
  border: "#e5e5e5"
  border-field: "#d4d4d4"
  on-green-accent: "#d8f999"
  focus-on-dark: "#bbf451"
  success: "#006045"
  success-surface: "#d0fae5"
  warning: "#973c00"
  warning-surface: "#fef3c6"
  info: "#00598a"
  info-surface: "#dff2fe"
  danger: "#c10007"
  danger-surface: "#ffe2e2"
  danger-button: "#e7000b"
  cms-menu: "#06392c"
  cms-menu-active: "#0b4d3b"
  logo-yellow: "#f4d92b"
typography:
  hero:
    fontFamily: Onest
    fontSize: 60px
    fontWeight: 500
    lineHeight: 1.15
    letterSpacing: -0.025em
  section-title:
    fontFamily: Onest
    fontSize: 36px
    fontWeight: 700
    lineHeight: 1.11
  card-title:
    fontFamily: Onest
    fontSize: 20px
    fontWeight: 600
    lineHeight: 1.375
  lead:
    fontFamily: Onest
    fontSize: 20px
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: Onest
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.625
  article:
    fontFamily: Onest
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.85
  label:
    fontFamily: Onest
    fontSize: 14px
    fontWeight: 600
    lineHeight: 1.43
    letterSpacing: 0.05em
  app-greeting:
    fontFamily: Onest
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.33
  app-title:
    fontFamily: Onest
    fontSize: 18px
    fontWeight: 700
    lineHeight: 1.56
  app-body:
    fontFamily: Onest
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.43
  app-small:
    fontFamily: Onest
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1.33
rounded:
  none: 0px
  app: 4px
  app-card: 6px
  sm: 8px
  md: 12px
  lg: 16px
  full: 9999px
spacing:
  gutter: 16px
  card-gap: 24px
  card-padding: 28px
  column-gap: 48px
  section: 64px
  section-lg: 80px
  app-page: 24px
  app-gap: 20px
  app-card-padding: 20px
components:
  site-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.full}"
    height: 52px
    padding: 0 32px
  site-button-hover:
    backgroundColor: "{colors.primary-hover}"
  site-button-on-green:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.primary-hover}"
    rounded: "{rounded.full}"
    padding: 12px 24px
  site-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.lg}"
    padding: "{spacing.card-padding}"
  site-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.sm}"
    height: 44px
  site-icon-tile:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    size: 56px
  app-button:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.app-body}"
    rounded: "{rounded.app}"
    padding: 8px 16px
  app-button-danger:
    backgroundColor: "{colors.danger-button}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.app}"
    padding: 8px 16px
  app-button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text-secondary}"
    rounded: "{rounded.app}"
    padding: 8px 16px
  app-card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.app-card}"
    padding: "{spacing.app-card-padding}"
  app-field:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.text}"
    rounded: "{rounded.app}"
    padding: 8px 12px
  app-menu-item-active:
    backgroundColor: "{colors.surface-quiet}"
    textColor: "{colors.text}"
    rounded: "{rounded.app}"
  badge-success:
    backgroundColor: "{colors.success-surface}"
    textColor: "{colors.success}"
    rounded: "{rounded.app}"
    padding: 2px 10px
  badge-warning:
    backgroundColor: "{colors.warning-surface}"
    textColor: "{colors.warning}"
    rounded: "{rounded.app}"
    padding: 2px 10px
  badge-info:
    backgroundColor: "{colors.info-surface}"
    textColor: "{colors.info}"
    rounded: "{rounded.app}"
    padding: 2px 10px
  badge-danger:
    backgroundColor: "{colors.danger-surface}"
    textColor: "{colors.danger}"
    rounded: "{rounded.app}"
    padding: 2px 10px
---

# JERAT Papua Design System

One visual language for everything JERAT Papua makes on a screen. It is drawn from two products: the public site (jeratpapua.org, with its CMS) and the staff application myJERAT Presensi.

## Overview

JERAT Papua is an indigenous rights NGO in Papua. Its design is calm, serious and warm. Content comes first: people and places on the site, today's work in an application.

There are two looks. A project uses one of them.

| | **Site** | **Application** |
|---|---|---|
| Reference | jeratpapua.org | myJERAT Presensi |
| For | The public: sites, campaigns, online reports | Staff: attendance, reporting, monitoring |
| Character | Spacious, photographic, a little handmade | Light, compact, quiet |
| Carried by | Photos and large titles | Lists, forms and status |
| Corners | Generous, 8 to 16px | Small, 4 to 6px |
| Text | 16 to 20px | 14px, with 12px for details |
| Colour | Emerald, sand and mint areas | White and grey; colour only means something |
| Ornament | Brush edges, sometimes a carving | None |

What they share: the typeface Onest, emerald as the main colour, thin grey lines, one family of line icons, and plain, polite words.

The CMS of the site is a third, smaller case, described at the end.

## Colors

### Shared

- **Emerald** (`primary`, darker on hover): the main action, links, what is selected.
- **Bright emerald** (`accent`): icons, lines, icon tiles, bars. Too light for normal text.
- **Greys** are neutral, without a blue tint: near-black for titles, dark grey for text, mid grey for dates and help, light grey for lines.

### Site

- White is the normal background. **Sand** and **Mint** set a section apart, one or two on a page.
- The **green gradient**, left to right, is for the footer, the header after scrolling, and a band with figures. Not for buttons.
- **Lime** appears only on green: small titles in the footer, and the focus ring on photos.

### Application

- Pages are very light grey, cards white, headings of tables and panels a light grey again.
- Every other colour is a status, and always means the same:

| Colour | Meaning | Examples |
|---|---|---|
| Emerald | Good, done, open | Terkirim, Disetujui, Aktif |
| Amber | Needs attention, late | Terlambat, belum lapor |
| Sky | Waiting, in progress, information | Menunggu, Draft, Filter aktif |
| Red | Refused, wrong, cannot be undone | Ditolak, an error, delete |
| Grey | Ended or not in use | Dibatalkan, Nonaktif, Ditutup |

- A status is dark text on a pale area of the same colour, with a word. Colour is never the only sign.
- Categories, codes and names of projects are not a status. Keep them grey, or pale emerald if they must stand out.

### Contrast

Normal text needs at least 4.5:1; icons and large text (from 24px, or 19px bold) 3:1.

| Text | On | Ratio | |
|---|---|---|---|
| Emerald | White / Mint / Sand | 5.4 / 5.1 / 4.6 | Any text |
| White | Emerald | 5.4 | Any text |
| Bright emerald | White | 3.7 | Icons and large text only |
| White | Bright emerald | 3.7 | Icons and large text only |
| Dark grey `text-secondary` | White / Sand | 7.8 / 6.7 | Any text |
| Mid grey `text-meta` | White / Sand | 4.7 / 4.0 | On white or the page grey, not on Sand |
| The four status badges | Their own pale area | 5.3 to 6.7 | Any text |

Both products still have buttons and links in bright emerald. New work uses `primary` for them.

## Typography

**Onest** for everything, in weights 400 to 700. Hierarchy comes from size and weight, not from a second typeface or from colour.

### Site

| Role | Phone → desktop | Weight |
|---|---|---|
| Title on a photo | 36 → 60px | 500 |
| Section title | 30 → 36px | 700 |
| Card title | 20px | 600 |
| Introduction | 18 → 20px | 400 |
| Text | 16 to 18px | 400 |
| Article | 17px, wide line spacing | 400 |
| Date, caption | 14px | 400 |
| Small label above a title | 14px capitals, emerald | 600 |

Lines of reading text stay short, about 75 characters. Titles break into even lines.

### Application

| Role | Size | Weight |
|---|---|---|
| Greeting on the dashboard, large figure | 24px | 700 |
| Page title | 18px | 700 |
| Title of a card or form | 14px | 600 |
| Text, fields, buttons | 14px | 400 to 600 |
| Detail, help, badge | 12px | 400 to 500 |
| Heading of a table, menu group or figure | 12px capitals, grey | 600 |

12px is the smallest size for anything that must be read. On a phone, text typed into a field is better at 16px, so that the screen does not zoom in.

## Layout

### Site

- Content sits in a centred column of at most 1536px, 16px from the edge on a phone.
- 64 to 80px of space above and below a section. Coloured sections need more, because of their painted edges.
- A main photo fills the first screen, with the title at the lower left.
- A section opens with a title and a thin emerald line that starts with a short thick piece.
- Prefer lines and space to boxes.

### Application

- A menu of 256px on the left, a slim bar on top, and the page beside it. Only the page scrolls. The menu can be folded away; on a phone it slides over the page.
- The page uses the width of the screen, with 24px around it and 20 to 24px between cards.
- The order is always: title with one line of explanation, what needs action, filters, then the list.
- Dashboard figures stand four in a row, two on a phone.
- Fields that belong together stand side by side on a wide screen, and below each other on a phone.

Both are designed for a phone first, about 390px wide.

## Elevation & Depth

Surfaces are flat. An even, thin grey line separates a card from the page, not a shadow.

- Shadows are for what really lies on top: menus, dialogs, floating buttons. In an application they are hardly visible.
- On hover a card's line turns light emerald; the card does not lift.
- Behind a dialog the page goes darker, about 40 to 50%.
- Over a photo, darken only behind the text, never the whole photo.

## Shapes

| | Site | Application |
|---|---|---|
| Buttons | Pill | 4px |
| Fields | 8px | 4px |
| Cards | 16px | 6px |
| Photos | 12 to 16px; main photos square | 4 to 6px |
| Badges and labels | Pill | 4px |
| Round | Icon buttons, avatars | Avatars, status dots, counters, icons beside a figure |

## Ornament

Only on the site.

| Piece | Where |
|---|---|
| **Brush edge**: dry paint, one long calm wave with a grainy edge | Below a main photo, between coloured sections, above the footer |
| **Carving**, after Papuan work | At the edge of one green box, below a quote, faint in the footer |
| **Weave**, as of a noken | Very faint over sand |
| **Leaf** of the logo | One, very faint, behind an introduction |

- One piece in one place. Not a pattern to fill space, and not in every section.
- Never over a photo.
- The carvings were drawn for JERAT Papua. Do not replace them with ready-made "tribal" patterns.
- An application may show a small greeting card on a holiday. It goes away afterwards, and it is the only decoration there.

## Components

### Buttons

- One main button per section or form: emerald with white text.
- **Site**: a pill, 48 to 56px high. On green it is white with emerald text. A second action is a text link with an arrow that moves a little on hover.
- **Application**: 36px high, 32px in a table. A second action is white with a grey line. Applying a filter is near-black, so that it does not compete with the main action. Red only for what refuses or deletes.
- The text says what happens: "Kirim Pesan", "Ajukan Izin", "Ya, batalkan".

### Cards

- **Site**: white, thin line, 28px inside, an icon in a mint tile, title, short text. News cards have no box: a 3:2 photo, a label on it, title, date.
- **Application**: white, thin line, 20px inside. A form or list has a title bar with a line below it.
- No card in a card.

### Figures

- **Site**: a large bold number with a short label, on green or in white cards.
- **Application**: a small grey heading, the number, one line that explains it, and a round pale icon at the right. If something must be done, that line is a link: "Tinjau sekarang".
- Progress is a thin bar with the percentage beside it.

### Badges

- **Site**: a pill for the kind of content or a topic.
- **Application**: a small rectangle with a dot and a word. Use the status colours above. The dot may pulse only while something is waiting or open.

### Menus

- **Site**: over the main photo, then green after scrolling. It hides on the way down and returns on the way up. Contact stands out as an outlined pill.
- **Application**: white, with a small icon before each name and grey headings between groups. The active item has a light grey area and dark text. A number shows how many wait. What is closed stays visible in grey, with the reason.

### Lists and tables (application)

- Light grey heading row, thin lines between rows, a light grey row on hover.
- The first column names the row, in darker text, with a detail below it in small grey.
- Status before the last column, actions at the right.
- Below the list: "Menampilkan 1–20 dari 134 laporan", and the page numbers.

### Filters

- **Site**: a wide search field and a Filter button that opens a panel with choices as pills. Active filters stay in sight, each with a cross.
- **Application**: a bar above the list with labelled fields, Terapkan and Reset, and a mark when a filter is active.

### Forms

- Label above the field, help and error below it. A red star for required, or the words Wajib and Opsional.
- The line of a field turns emerald when it is active and red when it is wrong.
- Show only the fields that matter now. More appear when an answer asks for them.
- Tell the result before sending, when it can be calculated: "3 hari kerja. Masuk kembali: Senin".

### Messages

- After an action: a pale bar in the status colour above the content, with one sentence.
- Before an action that cannot be undone: a small centred dialog with a round icon, a question, and two equal buttons. "Batal" comes first.
- When there is nothing: a grey icon, what is missing, and what to do next.

### Login

Name of the application in the centre, one line about it, and one narrow card with the form. No photo.

### Email

White, 600px wide, on a light grey page. Name of the application in emerald at the top, a greeting, a short text, at most one button, and the address of the office at the end.

## Icons

Line icons in the style of Lucide: thin even lines, round ends, one colour. 14 to 16px beside text, 20 to 28px in a tile. An icon supports a word and seldom replaces it. No emoji in place of an icon.

## Charts and maps

- Emerald for what matters, grey for the rest. A second series gets a clearly different colour, not another green.
- Write the value at the bar or line where there is room. Grid lines are hardly visible.
- On a map: bright emerald for current areas, a paler shade for earlier ones, grey-green for other land, white borders. Always with a legend, and with the same information in text.

## Photos

- Real photos of JERAT Papua's own work, with the photographer's name. No stock photos and no generated people.
- Show them as they are, without a colour filter. Keep text away from faces and hands.
- Choose a separate upright crop for phones.
- Show children, and sacred places or objects, only when it is certain that this is allowed.

## Motion

- Colours change in about 200ms, a photo grows slightly in 500ms. In an application, no more than that.
- On the site a title may rise once when the page opens, and slides change slowly.
- Movement stops under the pointer. For people who ask their device for less motion, nothing moves by itself.

## Logo

- The leaf with seven fingers stands for the seven customary territories. Never draw it with another number.
- The white outline belongs to it, so that it can stand on green and on photos. Do not recolour, stretch or redraw it. Its green is its own and is not used elsewhere.
- Horizontal in a header, at least 44px high; stacked in an introduction; the leaf alone in small places.
- A staff application is called "myJERAT" with its own name, such as myJERAT Presensi, beside a small emerald square with a white icon.

## Voice

- Plain, polite Indonesian, in short sentences. The site is also in English, with the same content.
- Say what happened and what to do: "Belum terkirim. Periksa kembali isian yang ditandai."
- Talk to staff as "Anda". Do not blame and do not joke about mistakes.
- Dates in words: 28 Agustus 2026, or 28 Agu 2026 in a table. Times with the zone: 23:59 WIT.

## Accessibility

- Everything can be reached with the keyboard, and the focus is always visible: emerald on light, lime on photos and green.
- What is tapped on a phone is at least 40px, better 44px.
- Titles follow each other in order, and every field has a label.

## The CMS of the site

The CMS follows the application look, with three differences: every corner is square, except avatars, switches and radio buttons; the menu is dark green, with the yellow of the logo for the active icon and for counters; and it has a dark theme. This is only for the CMS. A new staff application follows myJERAT Presensi.

## Do's and Don'ts

**Do**

- Leave space, and let one thing lead on every screen.
- Use the same component for the same thing.
- Look at every design on a phone and on a wide screen.
- Take something away before adding something.

**Don't**

- A coloured stripe on one side of a box or menu item.
- Purple or blue gradients, glowing shadows, glass everywhere, tinted cards everywhere.
- Ornament or decorative photos in a staff application. Photos that are data, such as those in a report, are fine.
- Scattered leaves, zigzag borders, carvings over photos.
- Many coloured sections one after the other.
- A colour in an application that means nothing.
