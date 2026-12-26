# Manan Patel — Portfolio

Personal portfolio for **Manan Patel** (AI/ML & Software Engineer), built around a centralized TypeScript data store (`src/data/`) and tokenized Light/Dark design system (`src/styles/tokens.css`).

## Features

- **Centralized Content Store:** Typed data modules under `src/data/` for profile, education/experience, tech stack, DSA stats, projects, Markdown learning notes, certificates, and contact links.
- **Live Integrations with Daily Cache:** GitHub contributions heatmap and LeetCode DSA statistics cached in `localStorage` with background refresh, plus Web3Forms contact submission.
- **Interactive Viewers:** Built-in PDF modal for resume and certificates (`pdfjs-dist`), and Markdown + Mermaid diagram reader for learning notes.
- **Dark / Light Theme:** Tokenized palette with zero-flash initial theme resolution.

## Development

```bash
npm install
npm run dev
```

## Environment Variables

Configure these in `.env` (or Vercel Project Settings) based on `.env.example`:

- `VITE_GITHUB_USERNAME`
- `VITE_LEETCODE_USERNAME`
- `VITE_WEB3FORMS_ACCESS_KEY`

## Build & Lint

```bash
npm run lint
npm run build
```
