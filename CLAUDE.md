# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Skills

When working on slides or Slidev configuration, use the `slidev-presentations` skill for complete syntax reference (layouts, code blocks, animations, MDC, frontmatter properties).

## Project Overview

A presentation on "vibe coding" and AI-assisted development, built with [Slidev](https://sli.dev) (v52) for a meetup talk. Slidev renders Markdown slides as a Vue-powered SPA with presenter mode, animations, and live coding support.

## Commands

- `npm run dev` — Start dev server with hot reload (default: http://localhost:3030)
- `npm run build` — Build static SPA to `dist/`
- `npm run export` — Export slides to PDF (requires `playwright-chromium`: install with `npx playwright install chromium`)

Slidev CLI also supports:
- `npx slidev format` — Auto-format slides.md
- `npx slidev --remote` — Enable remote access for audience viewing

## Architecture

**`slides.md`** — The single source of truth for all slide content. Slides are separated by `---`. The YAML frontmatter block at the top configures theme, transitions, and metadata.

### Slidev Conventions

- **Per-slide frontmatter**: Add YAML between `---` separators to configure individual slides (layout, class, transition, etc.)
- **Layouts**: Use `layout: center`, `layout: image-right`, `layout: two-cols`, etc. in per-slide frontmatter
- **Speaker notes**: Content below `<!--` on each slide appears in presenter mode (access via `http://localhost:3030/presenter`)
- **Code blocks**: Fenced code blocks render with syntax highlighting (Shiki). Add `{lines}` for line numbers, `{1-3|5}` for click-animated highlighting
- **MDC syntax**: Enabled (`mdc: true` in frontmatter) — use Vue component syntax directly in Markdown

### Extension Points

If customization is needed beyond what's in slides.md:

- `components/` — Drop Vue SFCs here; they auto-register as slide components
- `layouts/` — Custom slide layouts (Vue SFCs)
- `styles/` — Global CSS (`styles/index.css` is auto-loaded)
- `public/` — Static assets (images, etc.) referenced as `/filename.png` in slides
- `setup/` — Shiki, windicss, or other plugin setup files

None of these directories exist yet — create them as needed.
