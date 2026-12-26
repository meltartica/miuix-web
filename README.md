## miuix-web

A React + Tailwind CSS port of [compose-miuix-ui/miuix](https://github.com/compose-miuix-ui/miuix) for Next.js (App Router & Pages Router), Vite, Remix, Astro, and any React 18/19 + Tailwind app.

> This library is experimental. APIs may change without notice.

[![Live Demo](https://img.shields.io/badge/demo-live-3482FF?logo=githubpages&logoColor=white)](https://meltartica.github.io/miuix-web/)
[![React](https://img.shields.io/badge/react-18%20%7C%2019-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/typescript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/tailwindcss-4.1-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)

### Supported Frameworks & Targets

![Next.js](https://img.shields.io/badge/Next.js-000000?logo=nextdotjs&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Remix](https://img.shields.io/badge/Remix-000000?logo=remix&logoColor=white)
![Astro](https://img.shields.io/badge/Astro-BC52EE?logo=astro&logoColor=white)
![Web](https://img.shields.io/badge/Web-4285F4?logo=googlechrome&logoColor=white)

- **Next.js (App Router / Pages Router)** — zero Next-specific imports, `"use client"` banner included.
- **Vite + React / vinext / Remix / Astro** — standard ESM + CJS + TypeScript declarations.
- **Zero runtime dependencies** — only `react` and `react-dom` peer dependencies.

### Demos

> [!TIP]
> **Live Demo:** [https://meltartica.github.io/miuix-web/](https://meltartica.github.io/miuix-web/)

Run the interactive example app locally from `demo/`:

```bash
npm run demo:dev
```

### Modules

All modules are exported from `miuix-web` and mirror the upstream `miuix` package structure:

| Module        | Source                                            | Description                                                          |
| ------------- | ------------------------------------------------- | -------------------------------------------------------------------- |
| `ui`          | `src/basic`, `src/theme`, `src/anim`, `src/utils` | Core UI component library, theme system, color schemes, and animations |
| `preference`  | `src/preference`                                  | Preference components (`ArrowPreference`, `SwitchPreference`, etc.)  |
| `icons`       | `src/icons`                                       | 920 tree-shakeable variable symbols (`miuix-web/icons`, `/icons/*`, `/icons/all`) |
| `material`    | `src/material`                                    | Render primitives and glass material definitions                     |
| `blur`        | `src/blur`                                        | Backdrop blur effect primitives (`Backdrop`, `BlurDefaults`)         |
| `squircle`    | `src/squircle`                                    | Squircle (smooth rounded corner) shapes (`SquircleSurface`)          |
| `glass`       | `src/glass`                                       | Glass surfaces and components (`GlassSurface`, `GlassTopAppBar`, etc.) |
| `nav`         | `src/nav`                                         | Navigation controller and adaptive layout primitives                 |
| `window`      | `src/window`                                      | Window & caption bar styling primitives                              |

### Getting Started

```bash
npm install miuix-web
```

Import the Miuix tokens and base styles once at your app root:

```tsx
import "miuix-web/styles.css";
import { MiuixTheme, Card, SmallTitle, SwitchPreference } from "miuix-web";
```

### Usage

- Provide a color scheme via `<MiuixTheme colors={...}>`, e.g., `lightColorScheme()` or `darkColorScheme()`.

```tsx
import type { ReactNode } from "react";
import { MiuixTheme, darkColorScheme, lightColorScheme } from "miuix-web";

export function AppTheme({
  dark = false,
  children,
}: {
  dark?: boolean;
  children: ReactNode;
}) {
  const colors = dark ? darkColorScheme() : lightColorScheme();
  return <MiuixTheme colors={colors}>{children}</MiuixTheme>;
}
```

- Use `rememberThemeController` to manage modes and enable Monet dynamic colors. Pass `keyColor` to set a custom seed color.

```tsx
import type { ReactNode } from "react";
import {
  ColorSchemeMode,
  MiuixTheme,
  rememberThemeController,
} from "miuix-web";

export function AppTheme({ children }: { children: ReactNode }) {
  const controller = rememberThemeController(ColorSchemeMode.MonetSystem, {
    keyColor: "#3482FF",
  });
  return <MiuixTheme controller={controller}>{children}</MiuixTheme>;
}
```

### Documentation

Ported component and guide documentation lives under [`docs/port/`](docs/port/).
