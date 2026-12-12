# KryloCanvas (Web-WhiteBoard)

> **An advanced, zero-install, single-file HTML5 whiteboard, technical drafting and interactive teaching workspace.**

[![HTML5](https://img.shields.io/badge/HTML5-single%20file-orange)](https://developer.mozilla.org/en-US/docs/Web/Guide/HTML/HTML5)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8)](https://tailwindcss.com/)
[![Fabric.js](https://img.shields.io/badge/Fabric.js-5.3.1-blue)](http://fabricjs.com/)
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
5. [Technology Stack](#technology-stack)
6. [Getting Started & Usage](#getting-started--usage)
7. [Keyboard Shortcuts & Interaction Guide](#keyboard-shortcuts--interaction-guide)
8. [Author & Intellectual Property](#author--intellectual-property)

---

## Overview & Philosophy

**KryloCanvas (Web-WhiteBoard)** is an all-in-one web whiteboard and technical sketching application packaged inside one standalone HTML file. It bridges the gap between casual digital whiteboards and high-precision drafting software.

It is built for teachers, students, engineers, architects, presenters and planners. You get true-to-scale geometry instruments with edge snapping, 18 kinds of graph paper, real paper sizes from A6 to Tabloid, charts and a 66-picture art library, interactive tables, automatic flowcharts and mind maps, multi-page documents, import of PDF / Word / Excel / PowerPoint files, and clean PDF or image export.

KryloCanvas needs **no server, no build step and no installation**. It runs in any modern browser on desktops, laptops, tablets, phones and interactive flat panels. It also looks after memory carefully through lazy page loading, canvas virtualization and adaptive pixel ratios.

---

## Highlights at a Glance

* **True paper sizes**: A3, A4, A5, A6, B4, B5, Letter, Legal, Tabloid and Executive for normal and graph pages, drawn at **6 px = 1 mm**. Each page has its own size, and PDF export writes every page on its own matching sheet.
* **18 graph papers**: The 5 classic grids plus 13 new ones: Centimetre, 5 mm squares, Quad, Dot grid, Isometric dots, Hexagonal, Polar, Log-log, Semi-log, Cartesian X-Y axes, Trigonometric (π axis), Ternary and Normal probability.
* **Precision drafting**: An extensible ruler, a 180° protractor, 45° and 30°-60°-90° set squares, and a precision compass with radius readouts down to 0.01 cm. Snapping is moderate, so the pen locks to an edge only when you are tracing it.
* **Insert Chart & Art**: 12 chart types built from typed, pasted or CSV / Excel data, with custom series colours. The same window has arrows, marks and science elements, 36 maths symbols and **66 ready-made pictures** (nature, space and all eight planets, people and family, food, school objects, celebration).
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
| **Paper** | Ten paper sizes for normal and graph pages, a paper-size dialog, a multicolour paper tag beside every page, and PDF export that follows each page's paper. |
| **Large screens** | Pages are capped at 960 px wide and keep their true aspect ratio, so the first page is no longer bigger than the others. |
| **Graph paper** | 13 new grid types (18 in total) and a paper-size row in the graph dialog. |
| **Page styles** | New **Wide Lines** ruled style. |
| **Page buttons** | **CLOSE (deletes current page)** label, Clockwise rotate, Page Switcher, **Duplicate Page** and the **Paper Size** tag. |
| **Layers** | Lock / unlock, duplicate and flip per layer; a page actions bar (orientation and duplicate page). Locked objects are skipped by the eraser. |
| **Selection** | Duplicate and flip controls for any object, plus **Ctrl + D**. |
| **Shapes** | **DRAW** arrow tools for free arrows, uniform outline width, and an Outline / Fill split (weight and line style only under Outline). |
| **Insert** | New **Chart & Art** tool: 12 chart types, custom series colours through the Krylo colour wheel, elements, 36 maths symbols and 66 art pictures. |
| **Fonts** | Six new fonts, 13 in total. |
| **Office import** | Better Word, Excel and PowerPoint fidelity (formatting, table colours, charts, number formats, backgrounds), dark-page aware tables, import orientation, and **Import image as a page**. |
| **Export** | Per-type wording, live previews, an optional faint watermark with light / dark detection, and clean exports free for a limited time. |
| **Compass** | Structural fixes (brace and screw attached, labels below) and no centre-dot drift when the compass is moved quickly. |
| **Interface** | Aligned pill-window title bars on every screen size. Select / Preview / Select Page are the same size. Tool buttons turn blue instantly with a ripple and a click sound. White / black colour rings get a contrasting outline. Ink follows the page's light / dark colour. The page counter fits on all screens. Doodles decorate the workspace background. |

---

## Deep-Dive Feature Architecture

### 4.1 Universal Canvas & Adaptive Rendering Engine

* **Fabric.js (v5.3.1)** canvas pipeline. Every page is its own canvas, drawn at its real paper scale.
* **Two-step device pixel ratio**: The base ratio is capped at 1.0 on phones and low-memory devices, 1.5 on tablets and 2.0 on desktops. It rises temporarily for precision work such as zooming, instruments and fine graph grids.
* **Universal colour & thickness**: The toolbar colour and the 1–40 px thickness slider apply to the Pen, Fountain Pen, Pencil, Highlighter, shapes and compass output.
* **Ink follows the page**: When black or white ink is selected, it switches automatically to stay visible on dark or light pages.
* **History**: Every page keeps its own undo / redo stack, and custom attributes (locks, charts, art, connectors, tables) survive undo and redo.

### 4.2 Theming, Workspace & Interface

* **Day / Night pill switch** for the whole workspace.
* **Page themes**: White, Black and Grey, plus a **Custom Theme Colour** with a hue-saturation wheel, brightness, R/G/B, H/S/V, HEX and live contrast ratios.
* **Labelled Page Styling bar**: STANDARD THEMES, CUSTOM THEMES, BLANK, GRID, LINES, WIDE LINES, DOTS, GRAPH PAPER and PAPER SIZE.
* **Tool palette**: Select, Preview and Select Page are the same size. The chosen tool turns blue instantly, with a soft blue ripple that spreads from the centre and a gentle press. Every toolbar button gives a quiet, synthesized click sound.
* **Selected colour indicator**: In light mode, white gets a black outline on its inner circle. In dark mode, black gets a white one. The chosen colour is always visible.
* **Workspace doodles**: Faint outline doodles (coffee cups, pencils, notebooks, rulers, stars, planets and more) fill the empty space around the pages. They are drawn from a library of over 100 designs, balanced on both sides, and keep clear of the page buttons. They are white in dark mode and grey in light mode, and they are never saved or exported.
* **Adaptive header compaction** keeps the top bar on one line on smaller screens, and the page counter always fits.

### 4.3 Paper Sizes & Page Setup

| Paper | Size | Paper | Size |
| :--- | :--- | :--- | :--- |
| A3 | 297 × 420 mm | B5 | 176 × 250 mm |
| A4 | 210 × 297 mm | Letter | 8.5 × 11 in |
| A5 | 148 × 210 mm | Legal | 8.5 × 14 in |
| A6 | 105 × 148 mm | Tabloid | 11 × 17 in |
| B4 | 250 × 353 mm | Executive | 7.25 × 10.5 in |

* Pages are drawn at **6 px = 1 mm**, so prints at 100 % match a physical ruler. Graph paper can also use **Actual screen size** (3.78 px = 1 mm).
* Choose a size for the current page or for new pages. A multicolour tag beside each page shows its paper.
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

* Every grid is drawn as crisp vector lines at the real paper scale.
* Graph colours come in Light, Dark or Custom.
* An optional margin frame keeps whole grid cells inside it.
* Dialog actions: **Apply to Current**, **Add New Page** and **Apply to Both**, with a paper-size row.

### 4.5 Mathematical Drafting & Measuring Instruments

* **Trace Mode** snaps the pen to an instrument edge. **Markings Mode** makes the instrument a solid barrier that ink cannot cross. The snapping reach is moderate, so strokes are not over-corrected.
* **Extensible Ruler**: Centimetre / millimetre and inch scales, with resizing that keeps the scale accurate.
* **180° Protractor**: Dual degree scales, 1° / 5° / 10° ticks, a marking point, and arc or baseline tracing.
* **Set Squares**: 45° and 30°-60°-90°, with graduated legs.
* **Precision Compass**:
  * Lockable needle, an `↔ Extend` handle, and a radius readout in 0.01 cm steps.
  * Circle, 90° Arc, Custom Arc (1°–360°, with arc length in mm, cm, in or m), Mark Center and Flip.
  * A single on-compass radius badge sits below the body. The brace and screw stay attached, and the centre dot no longer drifts when the compass is moved quickly.
* All instruments read the active page's scale, so measurements stay correct on every paper size.

### 4.6 Drawing Tools & Universal Stroke Engine

* **Pen**, **Fountain Pen** (round-ended bold ink), **Pencil** (fine, half width) and **Highlighter** (translucent, 4× width).
* **Select**: Move, scale, rotate and delete. Pill controls let you **duplicate** and **flip** any selection, and images and shapes can be sent backward or brought forward.
* **Preview**: Pan and pinch-zoom across all pages with touch or Ctrl + mouse wheel.
* **Select Page**: Makes a page active without drawing on it.

### 4.7 Specialized Eraser Suite

1. **Normal Eraser**: A circular brush that cuts strokes with segment bisection.
2. **Pixel Lasso Eraser**: Erases along its own path.
3. **Section Eraser**: Drag a box to delete everything inside it.
4. **Region Eraser**: Scribble over objects to clear them.

Locked layers are always skipped by the erasers.

### 4.8 Shapes, Free Arrows & Stroke Customization

* **43 vector shapes**: Polygons, curves, arrows, symbols and flow shapes.
* **DRAW arrow tools** in the Shapes dialog. Drag on the page to draw a free arrow of any length and direction.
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
* The floating text pane offers B / I / U, alignment, exact sizes and colour, plus a docking `Aa` tab.

### 4.10 Insert Chart & Art

**Charts**: Column, Bar, Stacked, 100 %, Line, Area, Pie, Doughnut, Scatter, Radar, Stacked bar and Stacked area.
* Type or paste data, or load **CSV / Excel**. The parser handles thousands separators, percentages, (negatives), byte-order marks and empty columns.
* Legend, data labels and axis titles.
* Palettes (Krylo violet, Office, Ocean, Sunset and more) and per-series **custom colours** through the Krylo colour wheel.
* Select a chart later to edit its data.

**Elements**: Arrows & lines, Marks & icons, and Science & school pictograms.

**Maths symbols**: 36 editable text symbols (π Σ √ ∞ ∫ Δ θ α β λ μ Ω ± × ÷ ≠ ≤ ≥ ≈ ≡ ∝ ∠ ⊥ ∥ ° ∴ ∵ ∈ ∩ ∪ ⊂ ∅ ∀ ∃ → ⇌).

**Art library (66 pictures)**:
* **Nature & weather**: Sun, Rainbow, Flower, Tree, Pine tree, Palm tree, Leaf, Mountains, Cloud, Water waves, Water drop, Snowflake, Lightning, Mushroom, Cactus and Umbrella.
* **Space**: A Sun (star) diagram, Moon, Star, Moon & stars, Planet and Rocket, plus shaded models of Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus and Neptune.
* **People & animals**: Boy, Girl, Man, Lady, Old man, Old lady and Family, plus Bird, Fish and Butterfly.
* **Food, school & celebration**: Apple, Strawberry, Cherries, Ice cream, Cupcake, Pencil, Fountain pen, Books, Lightbulb, Clock, Globe, Kite, Boat, Car, House, Hot air balloon, Campfire, Heart, Trophy, Medal, Crown, Banner, Balloons, Gift, Star badge and Snowman.

### 4.11 Flowcharts, Process Trees & Mind Mapping

* **7 layouts**: Horizontal flow, Vertical tree, Mind map, Cycle, Decision tree, Org chart and Single node.
* **Connector arrows** stay attached to their blocks, and a Bézier handle lets you curve them. You can reverse, flip, bend 45° or straighten an arrow, and choose its line style and arrowhead.
* **Tree actions**: Child, Sibling, Fan (2 / 3 / 5 / custom), Fold and Auto-tidy.
* **Blocks**: Any of the 43 shapes, centred labels, per-block colour and font, border style and size.

### 4.12 Interactive Tables Engine

* Insert tables up to 10 × 10 by hovering, or up to 100 × 100 with numbers.
* Select cells, rows, columns or the whole table, and edit cells in place.
* Set cell spacing, column widths and row heights, fills, outlines and line styles.
* Add or remove rows and columns.
* Cell labels stay centred, and the Table styling toolbar is a pill window.

### 4.13 Memos & Sticky Notes

* Rounded notes with a soft glow and a colour ring or custom wheel.
* Backgrounds: Blank, Grid, Lines or Dots.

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

### 4.16 Export, Watermark & Lossless State

* **PDF – entire document**, **PDF – current page** or **Image**. The dialog text matches the chosen type.
* Each page is exported on its own paper size, in portrait or landscape.
* **Watermark choice**:
  * The optional watermark is faint diagonal *"Made with KryloCanvas"* text with the exact header logo, toned automatically for light or dark pages.
  * The **clean** option adds nothing ("free for a limited time").
  * Live previews show both choices.
* **Custom export name**: Spaces become underscores.
* **Lossless state (`KCWB1`)**: The whiteboard session is embedded in exported PDFs and restored, fully editable, on re-import.

### 4.17 Performance, Memory & Audio

* **Lazy page engine**: Few pages are awake at a time, a compressed page cache keeps recent pages, and each page has a pixel cap.
* **Canvas virtualization** for long documents, and **lazy ZIP decompression** with `DecompressionStream`.
* **Low-memory mode** for about 2 GB devices, a **Screen Wake Lock**, and **background memory release**.
* **Workspace doodles** are drawn only near the visible area.
* **Synthesized audio**: The welcome whoosh and the toolbar click are generated with the Web Audio API, with no audio files.

### 4.18 Floating Pill Windows & Dialog System

* The Text, Memo, Tables, Shapes, Flowchart, Compass, Layers, Chart & Art, Graph, Paper, Theme, Rulers and Export dialogs, the Shape style panel and the Table toolbar all open as movable pill windows. Each can be minimised, expanded and shrunk again.
* The title bar is the same everywhere: move, minimise, expand / shrink and close sit together on the right, on one line, with space after the title and no overlap on phones or desktops.
* The ☰ menu and the Instruction Guide remain simple dialogs without window buttons.
* The window controls are drawn SVG icons, so they look the same on every device.

---

## Technology Stack

* **Markup & structure**: HTML5 Canvas, SVG.
* **Styling**: Tailwind CSS (CDN), CSS Grid, container queries, custom properties.
* **Canvas engine**: Fabric.js (v5.3.1).
* **Documents**: PDF.js (v2.16.105), jsPDF (v2.5.1), JSZip (v3.10.1) with DecompressionStream, Mammoth.js (v1.4.2), SheetJS / xlsx (v0.18.5). All are loaded only when first needed.
* **Web fonts**: Google Fonts: Inter, Fredoka, Playfair Display, Silkscreen, Comic Neue, Caveat, Dancing Script, Kalam, Codystar, Archivo Black, UnifrakturMaguntia, Permanent Marker. Courier New is a system font.
* **Audio**: Web Audio API.

---

## Getting Started & Usage

KryloCanvas is a **single, self-contained `index.html` file**.

1. **Open directly**: Double-click `index.html`, or open it in any modern browser.
2. **Local static server**:
   ```bash
   python3 -m http.server 8000
   # or
   npx serve .
   ```
   Then visit `http://localhost:8000`.
3. **Online**: https://krylocanvas.vercel.app

On the welcome screen, tap **Let's go**. Then pick a theme, page style and paper size, and start writing.

---

## Keyboard Shortcuts & Interaction Guide

| Context | Action | Shortcut / Gesture |
| :--- | :--- | :--- |
| **Global** | Undo | `UNDO` button / `Ctrl + Z` |
| **Global** | Redo | `REDO` button / `Ctrl + Y` |
| **Selection** | Duplicate | Duplicate pill control / `Ctrl + D` |
| **Selection** | Flip | Flip pill controls (horizontal / vertical) |
| **Selection** | Delete | Red bin control / `Delete` key |
| **Preview** | Zoom | Pinch / `Ctrl + Mouse Wheel` |
| **Preview** | Pan | One-finger drag / left-click drag |
| **Text** | New text | Tap a page with the Text tool |
| **Text** | Edit text | Double-click / double-tap the text |
| **Shapes** | Free arrow | Shapes → DRAW arrow, then drag on the page |
| **Flowchart** | Edit label | Green pencil handle or double-tap the block |
| **Flowchart** | Curve arrow | Drag the green curve handle |
| **Compass** | Fix needle | Hold the red needle → **Fix** |
| **Compass** | Change radius | Drag `↔ Extend` or type the radius |
| **Tables** | Edit cell | Double-click / double-tap a cell |
| **Pages** | Reorder | Hold and drag the purple **Page Switcher** |
| **Pages** | Rotate 90° | Blue **Clockwise rotate** button |
| **Pages** | Duplicate | Teal **Duplicate Page** button or Layers → page actions |
| **Pages** | Delete | Red **CLOSE** button (deletes current page) |
| **Layers** | Lock / unlock | Lock icon on the layer row |

---

## Author & Intellectual Property

**KryloCanvas (Web-WhiteBoard)** was created and architected by **Abhimat Chatterjee**.

The complete software architecture, algorithms, snapping mathematics, design and intellectual property of this project belong to the author.

* **Creator & Architect**: Abhimat Chatterjee
* **Copyright**: © 2026 Abhimat Chatterjee. All rights reserved.
