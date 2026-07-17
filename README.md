<div align="center">

<img src="public/logo.png" alt="Sinemarka" width="96" />

# Sinemarka **Dev**

**Developer portfolio · Tools · Extensions · Web apps**

[![Live](https://img.shields.io/badge/Live-dev.sinemarka.com-E92063?style=for-the-badge)](https://dev.sinemarka.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Netlify](https://img.shields.io/badge/Netlify-Deployed-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com)

[Live Site](https://dev.sinemarka.com) · [GitHub](https://github.com/tolztekh/sinemarka-portfolio) · [Contact](mailto:dev@sinemarka.com)

</div>

---

## Overview

**Sinemarka Dev** is the public developer home of **Bilal Gümüş** — a sharp, Carbon-inspired portfolio that showcases projects, shipping tools, and product pages for real products people can install or open today.

Built for clarity first: strong typography, purposeful motion, three living themes (Rosé default, light, dark), and full **English / Türkçe** support.

> Crafted under the **Sinemarka** brand · Istanbul

---

## What’s inside

| | |
|---|---|
| **Portfolio** | Hero, about, projects grid, contact form |
| **Tools hub** | Extensions, plugins, and web apps with product deep-links |
| **Product pages** | Dedicated routes for Bookmark Toolkit & Deprem Takibi |
| **i18n** | English + Turkish — browser/OS Turkish defaults to TR; manual choice persists |
| **Themes** | Rosé / light / dark with `localStorage` persistence |
| **Polish** | Breadcrumbs, active nav, scroll restore, screenshot galleries, theme-aware scrollbars & `theme-color` |

---

## Featured tools

| Tool | Kind | Link |
|------|------|------|
| **Deprem Takibi** | Web app · PWA | [Product](https://dev.sinemarka.com/tools/deprem-takibi) · [Live](https://deprem.sinemarka.com) |
| **Sinemarka Bookmark Toolkit** | Chrome / Firefox extension | [Product](https://dev.sinemarka.com/tools/sinemarka-bookmark-toolkit) · [Chrome](https://chromewebstore.google.com/detail/sinemarka-bookmark-toolki/aakpojompkkpfgckmaaoaehaghepanck) · [Firefox](https://addons.mozilla.org/en-US/firefox/addon/sinemarka-bookmark-toolkit/) |
| **Google Photos Empty Album Cleaner** | Browser extension | [Repo](https://github.com/tolztekh/Google-Photos-Empty-Album-Cleaner) |
| **Simple External Link Favicon** | WordPress plugin | [Repo](https://github.com/tolztekh/Simple-External-Link-Favicon) |

---

## Stack

```text
React 19 + TypeScript · Vite 6 · Tailwind CSS 3 · React Router · Netlify
```

**Design language**

- IBM Plex Sans & IBM Plex Mono
- Carbon-inspired 8px grid, borders, and focus rings
- Theme tokens via CSS variables (`--t-*`)
- Theme-aware accent cursors, scrollbars, and mobile `theme-color`

**Languages**

- Toggle in the header (EN ↔ TR)
- First visit follows browser/OS language (`tr*` → Turkish, otherwise English)
- Explicit toggle is saved in `localStorage` (`sinemarka-locale`)

---

## Quick start

```bash
git clone https://github.com/tolztekh/sinemarka-portfolio.git
cd sinemarka-portfolio
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Local development server |
| `npm run build` | Typecheck + production build → `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | ESLint |

### Environment

Contact form uses [Web3Forms](https://web3forms.com/). Set in `.env` / Netlify:

```bash
VITE_WEB3FORMS_ACCESS_KEY=your_access_key
```

---

## Project structure

```text
src/
├── components/     # Header, Tools, galleries, language toggle, layout
├── context/        # Theme + Locale providers
├── data/           # Projects, tools, product page content
├── i18n/           # EN / TR message dictionaries
├── pages/          # Home + tool product routes
├── App.tsx         # Router
└── index.css       # Tokens, themes, cursors, scrollbars
public/
└── tools/          # Banners & screenshots per product
```

---

## Deploy

Hosted on **Netlify** as a Vite SPA (`netlify.toml` + SPA fallback).

```bash
npm run build
npx netlify deploy --prod
```

Live: [https://dev.sinemarka.com](https://dev.sinemarka.com)

---

## Contact

| | |
|---|---|
| **Developer** | Bilal Gümüş |
| **Email** | [dev@sinemarka.com](mailto:dev@sinemarka.com) |
| **Web** | [dev.sinemarka.com](https://dev.sinemarka.com) |
| **GitHub** | [github.com/tolztekh](https://github.com/tolztekh/) |
| **Location** | Istanbul, Turkey |

---

<div align="center">

**Sinemarka Dev** · Built by [Sinemarka](https://dev.sinemarka.com)

*Ship small. Ship sharp. Ship often.*

<br />

© Sinemarka. All rights reserved.

</div>
