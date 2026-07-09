# Sinemarka Developer Portfolio

A professional landing page for **Bilal Gümüş** under the **Sinemarka** brand. Built with React, TypeScript, Vite, and Tailwind CSS — styled to follow IBM Carbon Design System principles.

## Features

- Responsive layout (mobile-first)
- Light / dark mode with `localStorage` persistence
- IBM Plex Sans & IBM Plex Mono typography
- Carbon color palette and 8-point grid spacing
- Accessible semantic HTML, keyboard navigation, and focus states
- Component-based architecture

## Tech Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 3

## Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Build for production

```bash
npm run build
```

Output is written to the `dist/` directory.

### Preview production build

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── components/       # UI components (Header, Hero, About, etc.)
├── context/          # ThemeContext for light/dark mode
├── data/             # Static content (projects, nav links)
├── App.tsx           # Root layout
├── main.tsx          # Entry point
└── index.css         # Tailwind directives & base styles
```

## Contact

- **Developer:** Bilal Gümüş
- **Email:** dev@sinemarka.com
- **Location:** Istanbul, Turkey

## License

© Sinemarka. All rights reserved.
