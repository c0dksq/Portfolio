# How do i work this guide

A guide to remind myself how to work this thing

## Pages

- **`index.html`** — the homepage: hero, about, and contact.
- **`work.html`** — the full project archive. This is where the "See the work" button and the "Work" nav link both go. Every project in `_projects/` shows up here automatically, and clicking any project opens a quick-preview panel with its image and description.
- **`_projects/`** — one Markdown file per project. Each one becomes its own page (e.g. `_projects/iowgin.md` → `iowgin.html`).
- **`_layouts/project.html`** — the design every project page uses. Change it once and every project page updates.

## Adding or editing a project

**See [HOW-TO-ADD-A-PROJECT.md](HOW-TO-ADD-A-PROJECT.md).** Short version: each project is one Markdown file in `_projects/`. Copy `_projects/_TEMPLATE.md`, fill in the top, write underneath, commit. Everything else (project page, Work card, one-page view) is generated automatically by GitHub Pages.

## How to customize

Your name, bio, facts, email and social links live in **`SITE`** at the top of **`script.js`**.

You don't need to touch `index.html`, `work.html`, `projects.js` or `_layouts/project.html` for normal content updates.

### Adding real images

Create a folder called `images/` in the repo, drop your photos in, and point each project's `image` field at it, e.g. `images/marea-01.jpg`. Aim for images around 800×1000px (portrait) so they crop consistently in the grid.

### Changing colors and fonts

At the very top of **`style.css`** is a `:root { ... }` block with named variables (`--paper`, `--ink`, `--accent`, `--stone`, and the three font variables). Change a value there and it updates everywhere it's used. The current look uses a bold black/white base with one loud accent color (`--accent`, hot pink by default) — swap that hex for any color to instantly re-theme the marquee, ticker, and hover states.

### Marquee & ticker speed

Two looping animations drive the bold feel: the giant name banner in the hero, and the colored ticker strip above the work section. Their speeds are set in `style.css` on `.hero__marquee-track` and `.ticker__track` (`animation: marquee 22s ...` / `animation: ticker 16s ...`) — lower the seconds to speed them up.

### Buttons, links, nav items

- Nav links live in the `<nav class="nav__links">` block at the top of both `index.html` and `work.html` — edit both if you rename a section.
- Social/contact buttons come from `SITE.social` in `script.js` — add or remove entries there.
