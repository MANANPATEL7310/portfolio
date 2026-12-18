# Why Centralized Type Contracts Simplify React Apps

In a content-heavy application like a developer portfolio, scattering data shapes across components creates drift between UI cards, API services, and fallback objects.

## Decoupled Data Flow

```mermaid
flowchart TD
    Types["src/types/portfolio.ts"] --> Data["src/data/*.ts"]
    Types --> Services["src/services/*.ts"]
    Data --> Context["PortfolioProvider"]
    Services --> Context
    Context --> UI["Sections & Pages"]
```

## Practical Benefits

- **Compile-time safety:** Renaming or adding a field in `src/types/` immediately highlights every data file and component that needs an update.
- **Zero hardcoded UI strings:** Labels, empty states, and section titles stay cleanly editable from one place.
- **Safe API evolution:** Services normalize third-party JSON payloads into your internal interface before UI components ever see them.

```ts
export interface PortfolioStore {
  siteConfig: SiteConfig
  profile: ProfileData
  projects: ProjectsSectionData
  learning: LearningSectionData
}
```
