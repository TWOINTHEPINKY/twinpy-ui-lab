# tWinpy — UI Lab

> *genuine and dear*

Public design & UI sandbox for **TWINPY** — a quiet, arthouse-inspired space for cinema lovers built around the symbol of crossed pinkies (*twin the pinky*).

This repository is an open visual laboratory synced with **Google AI Studio**. It hosts isolated prototypes of color palettes, typography, theme transitions, and micro-interactions before they move into the main private platform.

---

## Visual Direction

A balance between melancholic cyberpunk twilight and calm readability — soft neon without harsh acid contrast.

### Color Tokens

| Role | Dark Theme (Default) | Light Theme |
| :--- | :---: | :---: |
| **Background** (`--bg-main`) | `#120E1A` | `#F6F4F9` |
| **Surface / Cards** (`--bg-surface`) | `#1C1528` | `#1C1528` |
| **Primary Text** (`--text-primary`) | `#F2E4EE` | `#F2E4EE` *(on cards)* / `#1C1528` *(on bg)* |
| **Muted Text** (`--text-muted`) | `#A58CA8` | `#A58CA8` |
| **Accent & Soft Glow** (`--accent`) | `#E86BA8` | `#E86BA8` |

### Typography
* **Primary Font:** `Jura` (Google Fonts — full Cyrillic & Latin support)

---

## Current Experiments

- [x] **Theme & Palette Sandbox** — Dark / Light mode switcher, live neon glow slider, copyable CSS tokens, and `Jura` typography test.
- [x] **Interactive 0.05-Step Rating Prototype** — Live weighted score preview for film criteria.
- [x] **tWinpy Monogram** — Minimalist crossed-pinkies mark integrated into the letter `W`.
- [x] **Scroll-Driven Cassette Card** — Interactive tactile film card prototype.

---

## Tech Stack (Sandbox)

* **React** + **Tailwind CSS**
* **Google AI Studio** (`BUILD → My apps`)

---

## Note on Scope

This repository intentionally contains **only isolated UI experiments**. The core TWINPY web application, database schema, rating engine, and backend logic are developed separately in a private repository.
