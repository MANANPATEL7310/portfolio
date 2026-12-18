# Zero Hardcoded CSS Using Tailwind v4 `@theme inline`

When building a portfolio with both **Light** and **Dark** themes, hardcoding hex colors directly in JSX classes (`bg-[#191815]`) quickly becomes painful to maintain.

## Architecture Overview

```mermaid
flowchart LR
    T["tokens.css<br/>(--palette-*, --token-*)"] --> M["theme.css<br/>(@theme inline)"]
    M --> U["Tailwind Utilities<br/>(bg-main, text-primary)"]
    T --> G["global.css<br/>(.portfolio-section, .portfolio-card)"]
    U --> C["React Components"]
    G --> C
```

## Why `@theme inline` Matters

In Tailwind CSS v4, `@theme inline` instructs Tailwind to emit CSS custom property references (`var(--palette-bg-main)`) rather than baking static hex strings at build time:

```css
[data-theme='dark'] {
  --palette-bg-main: #191815;
  --palette-text-primary: #F8F3EA;
}

[data-theme='light'] {
  --palette-bg-main: #F8F4EB;
  --palette-text-primary: #211E19;
}

@theme inline {
  --color-main: var(--palette-bg-main);
  --color-primary: var(--palette-text-primary);
}
```

### Key Takeaways

- [x] **Single source of truth** for all 17 light & dark palette colors
- [x] **Instant runtime theme switching** via `data-theme` attribute
- [x] **Zero duplicated hex values** inside React JSX or component files
