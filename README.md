# KryloCanvas (Web-WhiteBoard)

> **An advanced, zero-install, single-file HTML5 whiteboard, technical drafting and interactive teaching workspace.**

[![HTML5](https://img.shields.io/badge/HTML5-single%20file-orange)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8)](https://tailwindcss.com/)
[![Fabric.js](https://img.shields.io/badge/Fabric.js-5.3.1-blue)](http://fabricjs.com/)
[![Version](https://img.shields.io/badge/Version-1.0-16a34a)](https://krylocanvas.vercel.app)
[![Live](https://img.shields.io/badge/Live-krylocanvas.vercel.app-7c3aed)](https://krylocanvas.vercel.app)

**Live app:** https://krylocanvas.vercel.app
**Instruction guide (PDF):** https://krylocanvas.vercel.app/KryloCanvas-Instruction-Guide.pdf

---

## Table of Contents

1. [Overview & Philosophy](#overview--philosophy)
2. [Highlights at a Glance](#highlights-at-a-glance)
3. [What's New in This Release](#whats-new-in-this-release)
4. [Deep-Dive Feature Architecture](#deep-dive-feature-architecture)
   - [4.1 Universal Canvas & Adaptive Rendering Engine](#41-universal-canvas--adaptive-rendering-engine)
   - [4.2 Theming, Workspace & Interface](#42-theming-workspace--interface)
   - [4.3 Paper Sizes & Page Setup](#43-paper-sizes--page-setup)
   - [4.4 Page Styles & the 18-Type Graph Paper Library](#44-page-styles--the-18-type-graph-paper-library)
   - [4.5 Mathematical Drafting & Measuring Instruments](#45-mathematical-drafting--measuring-instruments)
   - [4.6 Drawing Tools & Universal Stroke Engine](#46-drawing-tools--universal-stroke-engine)
   - [4.7 Specialized Eraser Suite](#47-specialized-eraser-suite)
   - [4.8 Shapes, Free Arrows & Stroke Customization](#48-shapes-free-arrows--stroke-customization)
   - [4.9 Typography: 13 Krylo Fonts & the Text Studio](#49-typography-13-krylo-fonts--the-text-studio)
   - [4.10 Insert Chart & Art](#410-insert-chart--art)
   - [4.11 Flowcharts, Process Trees & Mind Mapping](#411-flowcharts-process-trees--mind-mapping)
   - [4.12 Interactive Tables Engine](#412-interactive-tables-engine)
   - [4.13 Memos & Sticky Notes](#413-memos--sticky-notes)
   - [4.14 Pages, Layers, Duplicate & Flip](#414-pages-layers-duplicate--flip)
   - [4.15 Multi-Format Import](#415-multi-format-import)
   - [4.16 Export, Watermark & Lossless State](#416-export-watermark--lossless-state)
   - [4.17 Performance, Memory & Audio](#417-performance-memory--audio)
   - [4.18 Floating Pill Windows & Dialog System](#418-floating-pill-windows--dialog-system)
   - [4.19 Built-in Calculator: Basic, Scientific & Conversion](#419-built-in-calculator-basic-scientific--conversion)
   - [4.20 Measurement Units & the Rulers Modal](#420-measurement-units--the-rulers-modal)
   - [4.21 Labelled Toolbars & Fast Theme Switching](#421-labelled-toolbars--fast-theme-switching)
   - [4.22 Calculator Conversion Coverage](#422-calculator-conversion-coverage)
   - [4.23 Saved Preferences & Session Portability](#423-saved-preferences--session-portability)
5. [Technology Stack](#technology-stack)
6. [Getting Started & Usage](#getting-started--usage)
7. [Keyboard Shortcuts & Interaction Guide](#keyboard-shortcuts--interaction-guide)
8. [Author & Intellectual Property](#author--intellectual-property)

---

## Overview & Philosophy

**KryloCanvas (Web-WhiteBoard)** is an all-in-one web whiteboard and technical sketching application packaged inside one standalone HTML file. It bridges the gap between casual digital whiteboards and high-precision drafting software.

It is built for teachers, students, engineers, architects, presenters and planners. You get true-to-scale geometry instruments with edge snapping, 18 kinds of graph paper, real paper sizes from A6 to Tabloid, 46 kinds of chart and a 412-picture art library, interactive tables, automatic flowcharts and mind maps, multi-page documents, import of PDF / Word / Excel / PowerPoint files, and clean PDF or image export.

KryloCanvas needs **no build step and no installation**, and your drawings and files stay on your device. It is also available as an **Android app** for Android 7 (Nougat) up to the latest version. It runs in any modern browser on desktops, laptops, tablets, phones and interactive flat panels. It also looks after memory carefully through lazy page loading, canvas virtualization and adaptive pixel ratios.

---

## Highlights at a Glance

* **True paper sizes**: A library of **152 paper sizes in 16 grouped menus** (ISO A, B, C, RA / SRA, US and ANSI, architectural, Foolscap, imperial press sizes, JIS, SIS, Chinese D series, ID cards and envelopes) for normal and graph pages, drawn at **6 px = 1 mm**. Each page has its own size, and PDF export writes every page on its own matching sheet.
* **18 graph papers, grouped by family**: Cartesian square grids, Cartesian coordinate planes, Dot grids, Angled and triangular grids, Polar grid and Logarithmic and statistical, each option carrying a category tag. The 5 classic grids plus 13 new ones: Centimetre, 5 mm squares, Quad, Dot grid, Isometric dots, Hexagonal, Polar, Log-log, Semi-log, Cartesian X-Y axes, Trigonometric (π axis), Ternary and Normal probability.
* **Precision drafting**: An extensible ruler, a 180° protractor, 45° and 30°-60°-90° set squares, and a precision compass with radius readouts down to 0.01 cm. Snapping is moderate, so the pen locks to an edge only when you are tracing it.
* **Two boards**: **Page by Page** sheets, or one endless **Seamless** board that also opens PDF, Office and image pages.
* **Charts, Art & Graphics**: 46 chart types built from typed, pasted or CSV / Excel data, with custom series colours. The same window has arrows, marks and science elements, 370 maths, Greek, Latin and science symbols with a search box, and **412 ready-made pictures** in 11 groups, with a search that accepts different spellings and everyday words.
* **Built-in Calculator**: Basic, Scientific and Conversion modes, with Casio-style exponent output for very large values, no digit limit with exact whole-number and decimal arithmetic, a History panel, a big-number engine for values such as `1000!` and `2^10000`, memory keys, Norm / Sci / Eng / Fix display modes, fraction and degree-minute-second views, statistics, 600+ units in 55 groups and a live **currency converter**.
* **20 measurement units**: Metric, imperial / US, nautical and typographic units, each drawn to true scale on the ruler, set squares and compass, chosen from grouped dropdowns.
* **250-design doodle library** around the pages, and **labelled buttons** in every toolbar and dialog.
* **+ Generate**: Describe a picture, diagram, map, science symbol or chart, and KryloAI (Powered by Google Gemini) draws it as a sharp vector image. **Change it** improves the drawing.
* **Crop anything**: Pictures, charts, graphics, elements, symbols, shapes, drawings, memos and text, with 8 handles, Guided or Free movement, and nothing lost.
* **Updates over the internet**: The Android app takes new versions from the website by itself, without installing again.
* **AI help (optional)**: KryloAI (Powered by Google Gemini) can make a flowchart from any text, draw a graphic, or suggest a picture, a chart or a fix for a file that will not open. One switch turns it on or off everywhere.
* **Laser pointer in any colour**: 8 colours, a multicolour trail, or your own colour from the wheel.
* **Light Mode (Day Mode) and Dark Mode (Night Mode)**: a View Transitions based theme change with a single confirmation toast.
* **Per-letter text styling**: Select any part of a text box with touch or mouse, drag two side handles across lines, and change only that part, including a custom highlight.
* **13 Krylo fonts**: The original seven plus Krylo Script Flow, Script Pen, Sans Dotted Max, Sans Heavy, Gothic and Marker.
* **Pages and layers**: Duplicate, rotate, reorder and delete pages. Each page has a paper-size tag. The Layers manager can lock, duplicate and flip layers and change a page's orientation.
* **Duplicate & flip anything**: Pill controls on any selection, plus **Ctrl + D**.
* **High-fidelity Office import**: Word formatting and table colours, Excel charts and number formats, and PowerPoint charts, shapes and backgrounds. You choose the import orientation (Auto / Portrait / Landscape).
* **Smart export**: Clear wording for each export type, live previews and an optional faint **"Made with KryloCanvas"** watermark. Clean exports are free for a limited time.
* **Polished interface**: Pill windows with a tidy, aligned title bar, a centre-spreading blue ripple, a subtle click sound, contrast-aware colour indicators, and faint note-themed doodles around the pages.
* **Long-session reliability**: Low-memory tuning for about 2 GB devices, a Screen Wake Lock, and release of unused PDF page memory when the tab is in the background.

---

## What's New in This Release

| Area | Change |
| :--- | :--- |
| **Boards** | Two buttons beside the logo: **Page by Page** and **Seamless**, an endless board with a movable zoom circle that opens into a zoom bar when tapped (2% to 6400%, with magnifying-glass buttons that change it by 5%), pinch, scroll and pan. PDF, Word, Excel, PowerPoint and image pages open on it side by side, and your Page by Page sheets can be copied onto it. It exports as a PDF divided into pages, one large PDF page, or an image of the whole board or the current view. |
| **Welcome screen** | It appears on both boards until **Let's go** is tapped once. |
| **Android app** | Version 1.0 for Android 7 (Nougat) up to the latest version, linked at the end of the Instructions page. It works offline, except for links, currency rates and AI help. |
| **Auto-save** | The canvas saves itself on the device every few seconds. When the Android app starts again, a card offers **Open your last saved canvas?** (already exported as a PDF) or **Open your last unsaved canvas?** (not exported, or changed since), and the last 3 canvases are under **Import as > Auto-saved canvases**, with an on / off switch. |
| **Open a canvas** | A PDF exported with **Keep it editable** opens again with its layers, text, charts, tables, flowcharts and imported pages, on any device. |
| **Save to a folder** | Exports go to Downloads (or the KryloCanvas folder inside Download on Android), or to a folder you choose once. It is remembered until you change it, where the browser supports it. |
| **AI help** | Optional KryloAI (Powered by Google Gemini) help in the Import menu, Charts, Art, Flowcharts and Currency, in any language, with one on / off switch and no length limit set by KryloCanvas. |
| **Currency** | Live conversion between currencies with search, a last-updated time and the source. Sentences such as `50 dollars in rupees` work too. |
| **Laser** | 8 colours, a multicolour trail and a custom colour wheel, in a window that follows Light and Dark Mode. **Done** closes the window and the laser stays on. The last colour is remembered. |
| **Closing windows** | Tap an empty area outside a window to close it. The Calculator and minimised windows stay open while you work, and typed text is saved. |
| **Sizes** | Much higher limits: thickness 1 to 200 px, erasers up to 600 px, shapes up to 5000 px, text 4 to 2000 px. Plus and minus buttons change a value by 1. |
| **Page zoom** | 20% to 1600% in the Preview tool, in steps of 5%. |
| **Add Page** | A green button beside every page adds a page right after it with the same paper, style and theme. |
| **Page Counter** | Tap the number and type a page to jump to it. |
| **Layout** | One switch point at **960 px** between the large and small layouts. |
| **Colours** | Selected options on purple always use white text. |
| **Paper** | A 152-size paper library in 16 grouped menus for normal and graph pages, a paper-size dialog, a multicolour paper tag beside every page (with full names on the chips), and PDF export that follows each page's paper. |
| **Large screens** | Pages are capped at 960 px wide and keep their true aspect ratio, so the first page is no longer bigger than the others. |
| **Graph paper** | 13 new grid types (18 in total), a paper-size row in the graph dialog, and a grouped picker with a category tag and a category badge on every option. |
| **Page styles** | New **Wide Lines** ruled style. |
| **Page buttons** | **CLOSE (deletes current page)** label, Clockwise rotate, Page Switcher, **Duplicate Page** and the **Paper Size** tag. |
| **Layers** | Lock / unlock, duplicate and flip per layer; a page actions bar (orientation and duplicate page). Locked objects are skipped by the eraser. |
| **Selection** | Duplicate and flip controls for any object, plus **Ctrl + D**. |
| **Shapes** | **DRAW** arrow tools for free arrows, uniform outline width, and an Outline / Fill split (weight and line style only under Outline). |
| **Insert** | New **Charts, Art & Graphics** tool with three tabs (Charts, Elements, Arts & Graphics) and a **+ Generate** button first in each: 46 chart types from typed data, CSV or Excel, custom series colours through the Krylo colour wheel, elements, 370 symbols and 412 searchable art pictures. |
| **Crop** | A Crop button for any selected item, with 8 handles. Guided snaps to the middle, thirds, quarters and a square with a small vibration; Free does not snap. |
| **Deleting** | The red cross and the `Delete` key remove everything that is selected together, and one Undo brings it back. |
| **Updates** | The Android app checks the website when it is online, downloads a new version quietly and uses it at the next start. **Check for updates** is in the Instructions. |
| **Loading screen** | Shows the KryloCanvas name and author under the icon. |
| **Fonts** | Six new fonts, 13 in total. |
| **Text selection** | Drag, double-tap or long-press to select, with two side handles and a **Cut / Copy / Paste** bar. |
| **Text styling** | Colour, font, size, bold, italic and underline apply to the selected letters only. New highlight panel with preset circles, a full colour wheel and opacity. |
| **Text panel** | Bright pink selected options, a solid OK strip in both themes and a slim scrollbar. |
| **Office import** | Better Word, Excel and PowerPoint fidelity (formatting, table colours, charts, number formats, backgrounds), dark-page aware tables, import orientation, and **Import image as a page**. |
| **Export** | Per-type wording, live previews, an optional faint watermark with light / dark detection, and clean exports free for a limited time. |
| **Compass** | Structural fixes (brace and screw attached, labels below) and no centre-dot drift when the compass is moved quickly. |
| **Calculator** | New Calculator with Basic, Scientific and Conversion modes: Casio-style `e+` / `e-` exponents, no digit limit with exact whole-number and decimal arithmetic, a History panel, sideways scrolling, a sticky display, a big-number engine, memory keys MC / MR / M+ / M-, display modes (Norm, Sci, Eng, Fix 2 / 4 / 6), fraction and DMS views, percent, polar / rectangular conversion, statistics and extra functions. |
| **Units** | 20 measurement units in ordered groups (Metric, Imperial / US, Nautical, typographic and other), drawn to true scale on the rulers, set squares and compass, with a radius box that widens to fit long unit names. |
| **Rulers & Measurement** | A calmer teal modal in light and dark mode, a light-teal unit dropdown, a tracing icon on the Trace buttons and an SVG protractor icon on the 180° Protractor heading. |
| **Labels** | Every icon-only button in the Table, Memo and Flowchart toolbars now carries a text label (Left / Centre / Right, Top / Middle / Bottom, Delete, Close, Clear, Thinner / Thicker, line styles and a Theme caption). |
| **Compass** (intro) | The four numbered steps of the compass introduction no longer carry icons. |
| **Theme switch** | Light / dark switching uses View Transitions with a short fade fallback, ignores taps while a switch is running, defers the history snapshot and shows only the one mode toast, **Light Mode (Day Mode)** or **Dark Mode (Night Mode)**. |
| **Doodles** | The workspace doodle library grows from over 100 to 250 designs. |
| **Interface** | Aligned pill-window title bars on every screen size. Select / Preview / Select Page are the same size. Tool buttons turn blue instantly with a ripple and a click sound. White / black colour rings get a contrasting outline. Ink follows the page's light / dark colour. The page counter fits on all screens. Doodles decorate the workspace background. |

---

## Deep-Dive Feature Architecture

### 4.1 Universal Canvas & Adaptive Rendering Engine

* **Fabric.js (v5.3.1)** canvas pipeline. Every page is its own canvas, drawn at its real paper scale.
* **Two-step device pixel ratio**: The base ratio is capped at 1.0 on phones and low-memory devices, 1.5 on tablets and 2.0 on desktops. It rises temporarily for precision work such as zooming, instruments and fine graph grids.
* **Universal colour & thickness**: The toolbar colour and the 1–200 px thickness slider, with plus and minus buttons, apply to the Pen, Fountain Pen, Pencil, Highlighter, shapes and compass output.
* **Opacity adjuster**: Press and hold (or right-click) the Pen, Fountain Pen, Pencil or Highlighter button to set its opacity from 5 % to 100 %.
* **Ink follows the page**: When black or white ink is selected, it switches automatically to stay visible on dark or light pages.
* **History**: Every page keeps its own undo / redo stack, and custom attributes (locks, charts, art, connectors, tables) survive undo and redo.

### 4.2 Theming, Workspace & Interface

* **Light Mode (Day Mode) / Dark Mode (Night Mode) pill switch** for the whole workspace.
* **Page by Page / Seamless switch** beside the logo. Work on both boards stays safe when you change.
* **Page themes**: White, Black and Grey, plus a **Custom Theme Colour** with a hue-saturation wheel, brightness, R/G/B, H/S/V, HEX and live contrast ratios.
* **Labelled Page Styling bar**: STANDARD THEMES, CUSTOM THEMES, BLANK, GRID, LINES, WIDE LINES, DOTS, GRAPH PAPER and PAPER SIZE.
* **Tool palette**: Select, Preview and Select Page are the same size. The chosen tool turns blue instantly, with a soft blue ripple that spreads from the centre and a gentle press. Every toolbar button gives a quiet, synthesized click sound.
* **Selected colour indicator**: In light mode, white gets a black outline on its inner circle. In dark mode, black gets a white one. The chosen colour is always visible.
* **Workspace doodles**: Faint outline doodles (coffee cups, pencils, notebooks, rulers, stars, planets and more) fill the empty space around the pages. They are drawn from a library of 250 designs, balanced on both sides, and keep clear of the page buttons. They are white in dark mode and grey in light mode, and they are never saved or exported.
* **Adaptive header compaction** keeps the top bar on one line on smaller screens, and the page counter always fits.

### 4.3 Paper Sizes & Page Setup

The paper dialog offers **152 paper sizes in 16 grouped menus**. The most-used sizes are listed below, and every size follows the same rules.

| Paper | Size | Paper | Size |
| :--- | :--- | :--- | :--- |
| A3 | 297 × 420 mm | B5 | 176 × 250 mm |
| A4 | 210 × 297 mm | Letter | 8.5 × 11 in |
| A5 | 148 × 210 mm | Legal | 8.5 × 14 in |
| A6 | 105 × 148 mm | Tabloid | 11 × 17 in |
| B4 | 250 × 353 mm | Executive | 7.25 × 10.5 in |

**Paper groups**

| Group | Covers |
| :--- | :--- |
| ISO A series (ISO 216) | 4A0 and 2A0 oversize down to A10 - office, school, drawings |
| ISO B series (ISO 216) | B0 to B10 - books, posters, passports |
| ISO C series and DL (ISO 269) | C0 to C10 and the DL envelope |
| ISO RA and SRA (ISO 217) | Raw press sheets RA0-RA4 and SRA0-SRA4 |
| North America - US traditional and ANSI | Letter, Legal, Tabloid, Half Letter, Executive, Junior Legal, ANSI C, D and E |
| North America - architectural (ARCH) | ARCH A to ARCH E, including E1, E2 and E3 |
| Foolscap | F4, Indian Foolscap, Foolscap Folio, Trimmed, Full, Double and Quad Foolscap |
| Traditional imperial press and book sizes | Crown, Demy, Royal, Imperial, Double Elephant and related sizes |
| JIS B series, SIS D / E / F / G series, Chinese D series | National standard series |
| ID cards, photo prints, envelopes (E series) and newspapers | Card, photo, envelope and newspaper formats |

* Pages are drawn at **6 px = 1 mm**, so prints at 100 % match a physical ruler. Graph paper can also use **Actual screen size** (3.78 px = 1 mm).
* Choose a size for the current page or for new pages. A multicolour tag beside each page shows its paper, and the chips carry the full paper name.
* Rotating a page swaps portrait and landscape and keeps the paper size.
* On large monitors, pages are capped at 960 px wide and keep their true aspect ratio.

### 4.4 Page Styles & the 18-Type Graph Paper Library

| Page style | Description |
| :--- | :--- |
| **Blank** | Clean canvas |
| **Grid** | 40 × 40 px orthogonal grid |
| **Lines** | Ruled lines with a margin |
| **Wide Lines** | Widely spaced ruled lines for big handwriting and young learners |
| **Dots** | Dot matrix |
| **Graph Paper** | 18 engineering and mathematical grids |

**Graph types**: Millimetre (1 mm), 2 Millimetre, Inch (1/10 in), Isometric 30°, Diamond 45°, Centimetre (1 cm), 5 mm squares, Quad (1/4 in), Dot grid (5 mm), Isometric dots, Hexagonal, Polar (degrees), Log-log (3 × 2 cycles), Semi-log (3 cycles), Cartesian X-Y axes, Trigonometric (π axis), Ternary (triangular) and Normal probability.

**Grouped picker**: The Select Graph Paper dialog sorts the 18 types into six families, each with a heading, a category tag on every option and a category badge for the chosen type.

| Family | Typical use |
| :--- | :--- |
| Cartesian square grids | Millimetre, centimetre and inch squared paper |
| Cartesian coordinate planes | X-Y axes and the trigonometric (π) axis |
| Dot grids | Dot grid and isometric dots |
| Angled and triangular grids | Isometric, diamond, hexagonal and ternary |
| Polar grid | Angles and radii in degrees |
| Logarithmic and statistical | Log-log, semi-log and normal probability |

* Every grid is drawn as crisp vector lines at the real paper scale.
* Graph colours come in Light, Dark or Custom.
* An optional margin frame keeps whole grid cells inside it.
* Dialog actions: **Apply to Current**, **Add New Page** and **Apply to Both**, with a paper-size row.

### 4.5 Mathematical Drafting & Measuring Instruments

* **Trace Mode** snaps the pen to an instrument edge. **Markings Mode** makes the instrument a solid barrier that ink cannot cross. The snapping reach is moderate, so strokes are not over-corrected.
* **Extensible Ruler**: Any of the 20 supported units, with resizing that keeps the scale accurate (see 4.20).
* **180° Protractor**: Dual degree scales, 1° / 5° / 10° ticks, a marking point, and arc or baseline tracing.
* **Set Squares**: 45° and 30°-60°-90°, with graduated legs drawn in the chosen unit.
* **Precision Compass**:
  * Lockable needle, an `↔ Extend` handle, and a radius readout in 0.01 cm steps.
  * Circle, 90° Arc, Custom Arc (1°–360°, with arc length in any of the 20 units), Mark Center and Flip.
  * A single on-compass radius badge sits below the body. The brace and screw stay attached, and the centre dot no longer drifts when the compass is moved quickly.
* All instruments read the active page's scale, so measurements stay correct on every paper size.

### 4.6 Drawing Tools & Universal Stroke Engine

* **Pen**, **Fountain Pen** (round-ended bold ink), **Pencil** (fine, half width) and **Highlighter** (translucent, 4× width).
* **Select**: Move, scale, rotate and delete. Pill controls let you **duplicate**, **flip** and **crop** any selection, and images and shapes can be sent backward or brought forward.
* **Preview**: Pan and pinch-zoom across all pages with touch or Ctrl + mouse wheel.
* **Select Page**: Makes a page active without drawing on it.

### 4.7 Specialized Eraser Suite

1. **Normal Eraser**: A circular brush that cuts strokes with segment bisection.
2. **Pixel Lasso Eraser**: Erases along its own path.
3. **Section Eraser**: Drag a box to delete everything inside it.
4. **Region Eraser**: Scribble over objects to clear them.

Locked layers are always skipped by the erasers.

### 4.8 Shapes, Free Arrows & Stroke Customization

* **56 vector shapes**: Polygons, curves, arrows, symbols and flow shapes.
* **DRAW arrow tools** in the Shapes dialog. Drag on the page to draw a free arrow of any length and direction, a **Freehand arrow** or a **Freehand curved arrow** that is fitted into a clean curve.
* **Shape style panel** with Outline and Fill tabs. Weight and line style appear only under Outline.
* Line styles: Solid, Dashed, Dotted, Dash-dot and Long dash. There are also opacity and size sliders.
* Outlines keep one even width when a shape is stretched, and the centre handle stays visible.

### 4.9 Typography: 13 Krylo Fonts & the Text Studio

| Krylo font | Typeface | Style |
| :--- | :--- | :--- |
| Krylo Sans | Inter | Modern clean |
| Krylo Sans Plus | Fredoka | Rounded display |
| Krylo Sans Premia | Playfair Display | Classic serif |
| Krylo Sans Dotted | Silkscreen | Dot matrix |
| Krylo Comic | Comic Neue | Cartoon & comic |
| Krylo Mono | Courier New | Monospace |
| Krylo Script | Caveat | Handwritten cursive |
| **Krylo Script Flow** *(new)* | Dancing Script | Flowing cursive |
| **Krylo Script Pen** *(new)* | Kalam | Neat handwriting |
| **Krylo Sans Dotted Max** *(new)* | Codystar | Bold dot pattern |
| **Krylo Sans Heavy** *(new)* | Archivo Black | Extra-bold display |
| **Krylo Gothic** *(new)* | UnifrakturMaguntia | Blackletter gothic |
| **Krylo Marker** *(new)* | Permanent Marker | Thick felt marker |

* The fonts work in the Text Studio, in table cells and in flowchart blocks.
* The floating text pane offers B / I / U, alignment, exact sizes and colour, plus a docking `Aa` tab. **Clipboard Text** opens an editor with Copy, Cut, Paste and Select All.

**Selecting and styling part of a text box**

* Drag to select. Double-click / double-tap picks a word, three clicks or taps pick a line, and a long press picks a word on touch screens.
* Two side handles adjust the selection, including across lines.
* A small bar offers **Cut**, **Copy** and **Paste**.
* Colour, font, size, bold, italic and underline change only the selected letters, so every letter can have its own colour. With nothing selected, the whole box changes.
* **Highlight**: choose a preset circle or the rainbow colour wheel (hue, saturation, shade, white to black, RGB, HEX), set the opacity, then tap **Highlight selected text**. A new highlight replaces the old one on the same letters; **Remove highlight** clears it.

### 4.10 Insert Chart & Art

**Charts**: Column, Bar, Stacked, 100 %, Line, Area, Pie, Doughnut, Scatter, Radar, Stacked bar, Stacked area, Bubble, Box and whisker, Histogram, Waterfall, Funnel, Heat map, Treemap, Combo, 100 % bar, Smooth line, Step line, Lollipop, Dot plot, Range, Dumbbell, Slope, Two-sided, Pareto, Candlestick, Error bars, Best-fit line, Ogive, Frequency polygon, Stem and leaf, Polar area, Radial bar, Half doughnut, Gauge, Waffle, Pyramid, Bullet, Gantt, Mosaic and Venn.
* Type or paste data, or load **CSV / Excel**. The parser handles thousands separators, percentages, (negatives), byte-order marks and empty columns, and leaves out columns such as phone or roll numbers.
* **AI help**: describe the chart you want, and KryloAI (Powered by Google Gemini) explains a data problem or suggests a type. Only the headings and the first few rows are sent, with names and long numbers hidden.
* Legend, data labels and axis titles.
* Palettes (Krylo violet, Office, Ocean, Sunset and more) and per-series **custom colours** through the Krylo colour wheel.
* Select a chart later to edit its data.

**Elements**: Arrows & lines, Marks & icons, and Science & school pictograms.

**Symbols**: 370 editable text symbols in 12 groups: operations and relations, sets and logic, calculus, geometry, arrows, powers and fractions, Greek small and capital letters, Latin letters, Roman numerals, science and units, and currency and marks. A search box finds them by name, for example `alpha` or `root`.

**+ Generate** (first in every tab, needs the internet):
* Arts & Graphics: pictures, labelled diagrams, maps, infographics, line drawings and icons.
* Elements: missing lab apparatus, circuit symbols, molecules, cells and maths figures.
* Charts: any chart that is not in the list, from your data. Names are replaced by codes before anything is sent.
* Results are cleaned SVG images: sharp at any size, and maps keep their proportions and scale bar. They can contain mistakes, and maps are approximate, so check them before use.

**Art library (412 pictures)**:
* **Groups**: Weather & nature, Space, Celebration, Science & learning, Home & tools, Vehicles & travel, Animals, Food & fruits, People, Places & buildings, and Sports & music.
* **Search**: Works with different spellings, joined or separate words and common Hindi words, for example `air plane`, `aeroplane` or `haathi`.
* **AI help**: When the search finds nothing, KryloAI (Powered by Google Gemini) can suggest the closest pictures in the library.
* Every picture is a vector object that can be resized, flipped and duplicated.

### 4.11 Flowcharts, Process Trees & Mind Mapping

* **Purple connection dots**: Tap a dot on a selected block to add a connected block. Drag it onto another block to connect the two.
* **Right-angle arrows**: Arrows turn at square corners and look for a way around other blocks. Straight and curved arrows remain available.
* **Labels, ends and reconnecting**: Type a label on any arrow, choose the start and end marks separately, and drag either end to another block.
* **Text to Flowchart with KryloAI**: Write steps, a story, notes, code or only a topic, in any language. KryloAI (Powered by Google Gemini) returns drawing commands (blocks, shapes, colours, arrows, labels, direction) and KryloCanvas draws them as editable blocks. **Change it** edits the last one.
* **Create from Text (no AI)**: Works offline. Type one link on each line, such as `A -> B : Yes`, or plain lines that are joined in order. Mermaid flowchart text is accepted too.
* **Fill and look**: Solid, hatch, cross-hatch or outline fills, with a neat, hand-drawn or rough look.
* **Align, space evenly and connect in order** for several blocks.
* **Keys**: Ctrl + arrow adds a block, Alt + arrow moves between blocks, Enter renames, Delete removes.
* **Laser pointer**: A trail in one of 8 colours, multicolour or a custom colour. It fades by itself and leaves no ink.

* **7 layouts**: Horizontal flow, Vertical tree, Mind map, Cycle, Decision tree, Org chart and Single node.
* **Connector arrows** stay attached to their blocks, and a Bézier handle lets you curve them. You can reverse, flip, bend 45° or straighten an arrow, and choose its line style and arrowhead.
* **Tree actions**: Child, Sibling, Fan (2 / 3 / 5 / custom), Fold and Auto-tidy.
* **Blocks**: Any of the 56 shapes, centred labels, per-block colour and font, border style and size.
* Line style buttons (solid, dashed, dotted) and the **Theme:** caption are labelled in words.

### 4.12 Interactive Tables Engine

* Insert tables up to 10 × 10 by hovering, or up to 100 × 100 with numbers.
* Select cells, rows, columns or the whole table, and edit cells in place.
* Set cell spacing, column widths and row heights, fills, outlines and line styles.
* Add or remove rows and columns.
* Cell labels stay centred, and the Table styling toolbar is a pill window.
* Toolbar buttons carry text labels: Left / Centre / Right, Top / Middle / Bottom, Delete and Close.

### 4.13 Memos & Sticky Notes

* Rounded notes with a soft glow and a colour ring or custom wheel.
* Backgrounds: Blank, Grid, Lines or Dots.
* Toolbar buttons carry text labels such as Thinner / Thicker, Clear and Close.

### 4.14 Pages, Layers, Duplicate & Flip

* **Page side buttons**:
  * **CLOSE** (deletes current page), shown when there is more than one page.
  * **Clockwise rotate**.
  * **Page Switcher** (press, hold and drag to reorder).
  * **Duplicate Page**.
  * **Paper Size** tag.
* **Page counter** with previous and next buttons.
* **Header stamp**: Date, day and `Page X / Y`, with its contrast adapted to the page.
* **Layers manager**:
  * Lists every object with a preview.
  * Drag to reorder, delete, **lock / unlock**, **duplicate** and **flip** layers.
  * A page actions bar changes **orientation** or **duplicates the page**.
  * Imported pages start locked at the bottom.
* **Duplicate & flip** for any selection, plus **Ctrl + D**.

### 4.15 Multi-Format Import

* **PDF**: Streamed with PDF.js byte-range loading and lazily rendered pages. Embedded fonts are drawn as exact outlines.
* **Images**: PNG or JPEG placed on the page, or brought in with **Import image as a page**. Landscape photos stay landscape.
* **Word (.docx)**: Bold, italic, highlight and colours are kept, along with the page size and orientation. Tables keep the author's colours, and default black / white text flips on dark pages.
* **Excel (.xlsx, .xls, .csv)**: Charts are rebuilt from their cell references. Number formats and coloured cells are kept, and sheets are paginated so they stay readable.
* **PowerPoint (.pptx)**: Slides with charts, preset shapes, pictures, backgrounds, strike-through, highlight and typefaces.
* **Import orientation**: Auto, Portrait or Landscape.
* **Seamless board**: Imported pages land side by side, up to 60 at a time, and start locked.
* **AI help**: If a file will not open, a window explains the likely reason and what to do. KryloAI (Powered by Google Gemini) receives only the kind of file, its size and the error message, never the file.

### 4.16 Export, Watermark & Lossless State

* **PDF – entire document**, **PDF – current page** or **Image**. On the Seamless board: PDF divided into pages, PDF as one large page, image of the whole board or of the current view. The dialog text matches the chosen type.
* Each page is exported on its own paper size, in portrait or landscape.
* **Watermark choice**:
  * The optional watermark is faint diagonal *"Made with KryloCanvas"* text with the exact header logo, toned automatically for light or dark pages.
  * The **clean** option adds nothing ("free for a limited time").
  * Live previews show both choices.
* **Custom export name**: Spaces become underscores.
* **Lossless state (`KCWB2`, earlier `KCWB1`)**: With **Keep it editable** on, the whiteboard session is embedded in the exported PDF and comes back, fully editable, through **Import as > Open a canvas**.
* **Save to**: Downloads, or a folder you choose where the browser supports it. The Android app uses the KryloCanvas folder inside Download, or any folder you choose, such as a new KryloCanvas folder in the internal storage. The chosen folder stays until you tap **Change folder**.

### 4.17 Performance, Memory & Audio

* **Lazy page engine**: Few pages are awake at a time, a compressed page cache keeps recent pages, and each page has a pixel cap.
* **Canvas virtualization** for long documents, and **lazy ZIP decompression** with `DecompressionStream`.
* **Low-memory mode** for about 2 GB devices, a **Screen Wake Lock**, and **background memory release**.
* **Workspace doodles** are drawn only near the visible area.
* **Synthesized audio**: The welcome whoosh and the toolbar click are generated with the Web Audio API, with no audio files.

### 4.18 Floating Pill Windows & Dialog System

* The Text, Memo, Tables, Shapes, Flowchart, Compass, Layers, Charts, Art & Graphics, Graph, Paper, Theme, Rulers and Export dialogs, the Shape style panel and the Table toolbar all open as movable pill windows. Each can be minimised, expanded and shrunk again.
* The title bar is the same everywhere: move, minimise, expand / shrink and close sit together on the right, on one line, with space after the title and no overlap on phones or desktops.
* The ☰ menu and the Instruction Guide remain simple dialogs without window buttons.
* The window controls are drawn SVG icons, so they look the same on every device.

### 4.19 Built-in Calculator: Basic, Scientific & Conversion

The **Calculator** button opens a movable pill window with three modes.

* **Basic**: Everyday arithmetic, percent and memory keys.
* **Scientific**: Trigonometry (degree / radian), inverse and hyperbolic functions, logarithms, powers and roots, factorial, permutations and combinations, constants and the statistics and conversion helpers listed below.
* **Conversion**: Unit conversion with grouped dropdowns, including very large and very small inputs, and live currency conversion.

**Result format**
* There is **no digit limit**. Whole numbers and decimals are calculated exactly and shown in full; endless decimals show 32 digits. Extremely large values, such as `1000000!`, use an exponent.
* **History** sits above the display in Basic and Scientific and keeps the last 100 results of each.
* Functions such as sin and log show up to 15 significant digits.
* The result can be selected and copied.
* The display scrolls sideways for long expressions and stays fixed at the top while the keys scroll.

**Big-number engine**
* Extended numbers handle results far beyond the normal range: `1000!`, `2^10000`, `nCr(1000, 500)`, `10^400` and `1000000!`.
* Factorials use an exact loop up to 1,000,000 and Stirling's formula with log-gamma beyond that.
* Invalid operations, such as `sqrt(-1)`, report **Math ERROR**.

**Keys and views**

| Feature | Details |
| :--- | :--- |
| **Memory** | MC, MR, M+ and M- |
| **Display modes** | Norm, Sci, Eng, Fix 2, Fix 4 and Fix 6, cycled from one key |
| **Fraction view** | Shows a result as a/b |
| **DMS view** | Converts a decimal angle to degrees, minutes and seconds; `dms()` is also available as a function |
| **Percent** | Percent key for markups and discounts |
| **Polar / rectangular** | `polr`, `pola`, `recx` and `recy` |
| **Statistics** | `stdev`, `stdevp`, `variance`, `median`, `sum`, `avg` and `prod` |
| **Special functions** | `erf`, `erfc`, `lgamma`, `sign` and `ranint` |
| **Answer memory** | `ans` carries the previous result, including big-number results, into the next calculation |

### 4.20 Measurement Units & the Rulers Modal

* **20 units in ordered groups**:

| Group | Units |
| :--- | :--- |
| **Metric (SI)** | Kilometre, Hectometre, Decametre, Metre, Decimetre, Centimetre, Millimetre, Micrometre |
| **Imperial / US** | Mile, Furlong, Chain, Yard, Foot, Inch, Thou (mil) |
| **Nautical, typographic and other** | Nautical mile, Fathom, Hand, Pica, Point |

* Every unit is **drawn to true scale** on the extensible ruler, the set squares and the compass, with a matching secondary scale, so the printed marks agree with a physical ruler.
* The same grouped dropdown serves the Rulers & Measurement modal, the compass radius and the custom-arc length. The compass radius box widens to fit long unit names.
* **Rulers & Measurement modal**: A toned-down teal colour scheme in light and dark mode, a light-teal custom dropdown, a generic tracing icon on the Trace buttons and an SVG protractor icon on the 180° Protractor heading.
* The compass introduction lists its four numbered steps in plain text.

### 4.21 Labelled Toolbars & Fast Theme Switching

* **Labels everywhere**: Icon-only buttons in the Table, Memo and Flowchart toolbars and in the dialogs show a short text label. The corner close cross keeps its icon.
* **Theme switch**: Light Mode (Day Mode) / Dark Mode (Night Mode) changes use the browser's View Transitions, with a short fade where they are not supported. Taps during a switch are ignored, the history snapshot is deferred, and one replaceable toast announces the new mode.
* **Doodles**: 250 outline doodles decorate the workspace.

---

### 4.22 Calculator Conversion Coverage

The calculator's Conversion mode has 600+ units in 55 groups, live currency conversion and numeral-base conversion. The main categories are:

| Category | Example units |
| :--- | :--- |
| Length | Metre, foot |
| Area | Square metre, square foot |
| Volume | Litre, US gallon |
| Mass | Kilogram, pound |
| Density | kg/m³, lb/ft³ |
| Speed | km/h, mph |
| Acceleration | m/s², standard gravity |
| Force | Newton, pound-force |
| Pressure | Bar, psi |
| Energy | Kilojoule, kilocalorie |
| Power | Kilowatt, horsepower |
| Torque | N·m, lbf·ft |
| Time | Hour, minute |
| Temperature | Celsius, Fahrenheit |
| Angle | Degree, radian |
| Frequency | Hertz, rpm |
| Data storage | GB, MiB |
| Data rate | Mbit/s, MB/s |
| Fuel economy | km/L, US mpg |
| Volume flow rate | L/min, US gpm |
| Mass flow rate | kg/h, lb/h |
| Electric charge | mAh, coulomb |
| Other electrical and magnetic | Current, voltage, resistance, capacitance, inductance, flux |
| Light and radiation | Lux, candela per square metre, becquerel, gray, sievert |
| Heat and fluids | Specific heat, thermal conductivity, viscosity, surface tension |
| Chemistry | Mole, molar concentration |
| Ratio and percent | Percent, parts per million |
| Number names | Lakh, crore, million |
| Cooking | Cup, tablespoon, teaspoon |
| Indian land area | Bigha, katha, chhatak, decimal (West Bengal) |

* The unit lists are category-specific. The converter supports entering a value in either direction, swapping the source and destination, copying the result, and displaying the converted value in all available units for the selected category.
* **Currency** needs the internet. Rates come about every hour from Open Exchange Rates through `api/rates.js`. If it is not set up or not reachable, the app uses ExchangeRate-API, then the open Currency API, then Frankfurter (European Central Bank), which change once a day. Hourly rates are usually 1 to 2 hours old at most, so a small difference from Google or a bank is normal. The last-updated time and a live clock are shown in GMT, with the viewer's own local time and its difference from GMT in brackets (IST in India). The source is always shown. Rates never come from KryloAI, and banks and payment apps add their own charges.
* **Base conversion** supports integer values in bases 2 through 36, including binary, octal, decimal and hexadecimal. It uses exact whole-number conversion and accepts arbitrarily large integer values; fractional values are not supported in this mode.
* The calculator also accepts keyboard input in Basic mode: digits, decimal point, `+`, `-`, `*`, `/`, Enter or `=`, Backspace, Escape, Delete and `%`.

### 4.23 Saved Preferences & Session Portability

KryloCanvas stores a small set of interface and workflow preferences in browser `localStorage`, when the browser permits it:

| Preference | Storage key | Behaviour |
| :--- | :--- | :--- |
| Measurement unit | `kcUnit` | Remembers the selected unit used by the ruler and compass. |
| Default paper size | `kcPaperSize` | Remembers the selected paper size for subsequent page setup. |
| Export watermark choice | `kcWatermark` | Remembers whether watermarking is enabled for export. |
| Import orientation | `kcImportOrient` | Remembers Auto, Portrait or Landscape for supported document imports. |
| AI help | `kcAI` | Remembers whether AI help is on or off. |
| AI use today | `kcGem` | Counts today's AI requests on this device (60 suggestions, and 60 graphics and flowcharts a day). |
| Auto-save | `kcAuto` | Remembers whether auto-save is on or off. |
| Editable PDF | `kcKeepEdit` | Remembers the **Keep it editable** choice. |
| Save to | `kcDest` | Remembers Downloads or Choose a folder. |
| Zoom circle | `kcZoomAt` | Remembers where the zoom circle was left on the Seamless board. |
| Laser colour | `kcLaser` | Remembers the last laser colour and the custom colour. |
| Currency pair | `kcMoneyPair` | Remembers the last two currencies. |

These are browser-local preferences, not a cloud account or a synchronised project library. Clearing site data or using another browser/device can remove or reset them.

**Auto-save**

* The canvas is stored in the browser's IndexedDB (`kryloAuto`) on the device, only when something has changed. The last 3 canvases are kept. Nothing is sent to a server.
* Clearing site data, private browsing or uninstalling the app removes them. If the storage is full, auto-save stops and a message asks you to export a PDF.

**Portable editable PDF state**

* With **Keep it editable** on, PDF export adds a compressed `KCWB2` copy of the canvas inside the PDF, with its pictures and imported files. **Open a canvas** (or a normal PDF import) finds it and restores the editable pages. PDFs from older versions with a `KCWB1` payload still open.
* The editable copy is added when the imported files on the canvas total less than 80 MB. Above that, the PDF is still exported, as pages only, and a message says so.
* This embedded state is a convenience for transferring supported KryloCanvas sessions. It should not be treated as a replacement for keeping the original working file or as a guarantee that every third-party PDF editor will preserve the custom metadata.

**Operational notes**

* The welcome screen provides **Let's go** and **Reopen Workspace** entry points. The header also includes refresh and close controls; refresh reloads the page, and the auto-saved canvas can be opened again afterwards. Export a PDF to keep important work for good.
* The application uses browser memory and local rendering resources for its pages. Large imported documents and complex pages can still be limited by the device's available memory, browser limits and file size, despite the lazy-page and cache-management systems.
* The Screen Wake Lock is requested only when supported and while the document is visible. Browsers may release it or deny the request, for example due to platform power policies.

---

## Technology Stack

* **Markup & structure**: HTML5 Canvas, SVG.
* **Styling**: Tailwind CSS (CDN), CSS Grid, container queries, custom properties.
* **Canvas engine**: Fabric.js (v5.3.1).
* **Documents**: PDF.js (v2.16.105), jsPDF (v2.5.1), JSZip (v3.10.1) with DecompressionStream, Mammoth.js (v1.4.2), SheetJS / xlsx (v0.18.5). All are loaded only when first needed.
* **Delivery**: Tailwind CSS and the JavaScript libraries are referenced from CDNs; Google Fonts are fetched from Google Fonts. The HTML file is standalone in terms of application packaging, but it is not fully offline/self-contained unless these external assets are available locally or cached.
* **Web fonts**: Google Fonts: Inter, Fredoka, Playfair Display, Silkscreen, Comic Neue, Caveat, Dancing Script, Kalam, Codystar, Archivo Black, UnifrakturMaguntia, Permanent Marker. Courier New is a system font.
* **Audio**: Web Audio API.

---

### Runtime & Browser Notes

* The application is delivered as a single HTML document, but it references external CDN resources for Tailwind CSS, Fabric.js, PDF.js, jsPDF, JSZip, Mammoth.js and SheetJS, as well as Google Fonts. An internet connection is therefore needed for the complete experience when those resources have not already been cached by the browser.
* The core canvas is powered by Fabric.js 5.3.1. Document libraries are loaded on demand when their corresponding import or export workflows are used, rather than all being downloaded at initial page load.
* The application uses modern browser capabilities where available, including Pointer Events, `devicePixelRatio`, `navigator.deviceMemory`, the Screen Wake Lock API, View Transitions, `DecompressionStream`, the Web Audio API and the Clipboard API. Some are optional and have fallbacks or are skipped when unsupported.
* For the most reliable experience, use an up-to-date version of Chrome, Edge, Firefox or Safari. Browser permissions and security policies can affect clipboard access, wake lock and some file operations. A local static server (see below) is a useful alternative if opening the file directly causes browser restrictions.
* The app is client-side: the supplied HTML contains the interface and application logic, and file import/export is handled in the browser. There is no account or sync service. The only server code is two small optional helpers, `api/gemini.js` and `api/rates.js`.
* **AI help setup**: Add your Google Gemini API key in Vercel under Settings > Environment Variables as `GEMINI_API_KEY`, then redeploy. Never write the key in any file of this repository. Without a key everything else still works. The helper runs for up to 3 minutes, because drawing a graphic takes longer. For drawing it asks for Google's newest Flash model first (`gemini-flash-latest`), then Gemini 3.8 Flash, then Gemini 3.5 Flash-Lite. The free daily allowance belongs to the key and is shared by all users.
* **Hourly currency rates setup**: Add a free Open Exchange Rates App ID in Vercel as `RATES_KEY`, then redeploy. All visitors share one saved copy, refreshed after about 75 minutes, to stay inside the free monthly limit.
* **Publishing an update**: Raise the number in `<meta name="kc-build">` in `index.html` and upload the website files. The website changes at once, and installed Android apps pick it up when they are online. The app checks the file, and returns to its built-in version if a new one does not start. GitHub also builds a new `KryloCanvas.apk` with the same website version each time `index.html` changes, so new people always download the latest one. Only changes to the Android part itself need a new project zip and an install over the old app.
* **Offline use**: After the site has been opened once, `sw.js` keeps it available offline. Currency rates and AI help always need the internet.

---

## Getting Started & Usage

KryloCanvas is a **single, self-contained `index.html` file**. The other files in this repository support it:

| File | Purpose |
| :--- | :--- |
| `index.html` | The whole website |
| `KryloCanvas (Web-WhiteBoard).html` | The same page as a single file to keep or share |
| `sw.js`, `manifest.json`, icons | Offline use and "Add to Home screen" |
| `KryloCanvas-Instruction-Guide.pdf` | The instruction guide |
| `KryloCanvas.apk` | The Android app |
| `api/gemini.js` | The optional AI help |
| `api/rates.js` | Hourly currency rates |
| `KryloCanvas-Android-Project.zip` | The Android app project |
| `.github/workflows/build.yml` | Builds the Android app when the website or its project changes, and puts the new `KryloCanvas.apk` here |
| `.vercelignore` | Keeps the Android project off the website |
| `vercel.json` | Download and update settings for Vercel |

1. **Open directly**: Double-click `index.html`, or open it in any modern browser.
2. **Local static server**:
   ```bash
   python3 -m http.server 8000
   # or
   npx serve .
   ```
   Then visit `http://localhost:8000`.
3. **Online**: https://krylocanvas.vercel.app
4. **Android app**: Open Instructions (the three lines at the top left) and use the link at the end.

On the welcome screen, tap **Let's go**. Then pick a theme, page style and paper size, and start writing.

---

## Keyboard Shortcuts & Interaction Guide

| Context | Action | Shortcut / Gesture |
| :--- | :--- | :--- |
| **Global** | Undo | `UNDO` button / `Ctrl + Z` |
| **Global** | Redo | `REDO` button / `Ctrl + Y` |
| **Selection** | Duplicate | Duplicate pill control / `Ctrl + D` |
| **Selection** | Crop | **Crop** control, then drag the 8 handles / arrow keys, `Enter` to apply, `Esc` to cancel |
| **Selection** | Flip | Flip pill controls (horizontal / vertical) |
| **Selection** | Delete | Red cross control / `Delete` or `Backspace`, also for several items |
| **Preview** | Zoom | Pinch / `Ctrl + Mouse Wheel` |
| **Seamless** | Zoom | Pinch / `Ctrl + Mouse Wheel` / side slider |
| **Seamless** | Move around | Two fingers / scroll / `Space` + drag |
| **Laser** | Choose a colour | Tap **Laser**, then a colour; **Done** keeps the laser on, any other tool or `Esc` stops it |
| **Preview** | Pan | One-finger drag / left-click drag |
| **Text** | New text | Tap a page with the Text tool |
| **Text** | Edit text | Tap the text (Text tool) or double-click it (Select tool) |
| **Text** | Select | Drag, or double-tap a word / triple-tap a line, then move the side handles |
| **Text** | Extend selection | `Shift` + click |
| **Text** | Cut / Copy / Paste | Selection bar / `Ctrl + X`, `C`, `V` |
| **Shapes** | Free arrow | Shapes → DRAW arrow, then drag on the page |
| **Flowchart** | Edit label | Green pencil handle or double-tap the block |
| **Flowchart** | Curve arrow | Drag the green curve handle |
| **Compass** | Fix needle | Hold the red needle → **Fix** |
| **Compass** | Change radius | Drag `↔ Extend` or type the radius |
| **Tables** | Edit cell | Double-click / double-tap a cell |
| **Calculator** | Memory | MC / MR / M+ / M- keys |
| **Calculator** | Display mode | Mode key cycles Norm, Sci, Eng, Fix 2 / 4 / 6 |
| **Pages** | Reorder | Hold and drag the purple **Page Switcher** |
| **Pages** | Rotate 90° | Blue **Clockwise rotate** button |
| **Pages** | Duplicate | Black **Duplicate Page** button or Layers → page actions |
| **Pages** | Delete | Red **CLOSE** button (deletes current page) |
| **Layers** | Lock / unlock | Lock icon on the layer row |

---

## Author & Intellectual Property

**KryloCanvas (Web-WhiteBoard)** was created and architected by **Abhimat Chatterjee**.

The complete software architecture, algorithms, snapping mathematics, design and intellectual property of this project belong to the author.

* **Creator & Architect**: Abhimat Chatterjee
* **Copyright**: © 2026 Abhimat Chatterjee. All rights reserved.
