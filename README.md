# tWinpy — UI Lab

> *genuine and dear*

**Live Sandbox (Vercel):** [Открыть интерактивную песочницу →](https://twinpy-ui-lab.vercel.app)  
**Main App (MVP Beta):** [twinpy-web.vercel.app](https://twinpy-web.vercel.app) · **Devlog:** [t.me/twinpy](https://t.me/twinpy)

Public design & UI laboratory for **tWinpy** — a quiet, tactile cinema space built around the symbol of crossed pinkies (*twin the pinky*). Synced with **Google AI Studio** as an open testing ground for themes, optical controls, and animations before they ship to the main platform.

---

## Visual Direction (Phase 2A)

A balance between melancholic 35mm night-cinema grain, soft optical glass, and calm readability — zero acid contrast.

### Color & Surface Tokens

| Role | Dark Theme (Default) | Velvet Light Theme |
| :--- | :---: | :---: |
| **Background** (`--bg-main`) | `#120E1A` *(deep twilight purple)* | `#ECE3E6` *(warm beige-lilac velvet)* |
| **Surface / Matte Plastic** (`--bg-surface`) | `#1C1528` | `#1C1528` |
| **Primary Text** (`--text-primary`) | `#F2E4EE` | `#F2E4EE` *(on cards)* / `#261A30` *(on velvet)* |
| **Muted Text** (`--text-muted`) | `#A58CA8` | `#A58CA8` *(on cards)* / `#685570` *(on velvet)* |
| **Accent & Soft Glow** (`--accent`) | `#E86BA8` | `#E86BA8` |

### Typography & Texture
* **Interface Font:** `Jura` (Google Fonts — Cyrillic & Latin, antialiased)
* **Editorial Display (Homepage):** `Oi` (glass-outline) + `Fraunces` (soft optical serif)
* **Atmosphere:** Global static 35mm analog film grain + diffused rose halo across every page

---

## Sandbox Modules & Progress

- [x] **Beta Lab & Community Hub (`Бета`)** — Interactive hypnotic liquid-mercury / optics playground, direct community links (Telegram devlog, `bugs & suggestions` chat, YouTube), and a built-in tactile feedback composer for ideas & bugs.
- [x] **Atmosphere, Velvet Themes & Optical VHS UI (`Темы`)** — Dark twilight (`#120E1A`) & warm beige-lilac velvet light theme (`#ECE3E6`), animated VHS film-strip background with frame flashes, live 35mm grain & neon halo sliders, copyable CSS tokens, borderless optical `LensButton` / `LensSegmentedControl` & VHS icons.
- [x] **Homepage & Neon Search Wave (`Главная`)** — Glass-outline `Oi` + `Fraunces` hero, iPhone-style neon search wave wash, and 3D hypnotic cards (*Quiet tWinpy* & *Pinky Pact*).
- [x] **Vertical VHS 3D Cassette & `0.05` Cassette Sliders (`3Д кассета`)** — Physically layered 3D VHS unboxing with spinning reels in D-windows, paper ruled label, glass mini-cassette sliders with rotating hubs, and `?` criteria tooltips.
- [x] **Cinema Pulse Profile UI (`Профиль`)** — Frameless glass diary cards with animated sorting and interactive *Cinema Pulse* spline & score-spectrum chart.
---

## Tech Stack (Sandbox)

* **React** + **Tailwind CSS** + **Framer Motion**
* **Google AI Studio** (`BUILD → My apps`) → Auto-deployed via **Vercel**

---

## Note on Scope

This repository intentionally contains **only isolated UI experiments**. The core tWinpy web application, database schema, server-side rating engine, and anti-spam logic are developed separately in a private repository.
