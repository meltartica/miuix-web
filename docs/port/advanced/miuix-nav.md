# Navigation Support

`miuix-nav` is a self-contained Compose Multiplatform navigation runtime with **continuous stack depth** as its core model. The whole back stack is driven by a single `Animatable<Float>` (`animatedTop`); every entry's visuals are a pure function of its relative depth. This makes continuous push/pop, fully custom float-driven transitions, and 1:1 gesture back fall out naturally. It has **zero dependency** on `androidx.navigation3`.

> **Upstream Documentation:** [Navigation Support](https://compose-miuix-ui.github.io/miuix/guide/miuix-nav) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Setup

In `miuix-web`, `useNavController`, `rememberNavBackStack`, `NavDisplay`, and `NavTransitions` are exported directly from `miuix-web`:

```tsx
import { NavDisplay, NavTransitions, useNavController } from "miuix-web";
```

Upstream Gradle (`build.gradle.kts`):

```kotlin
implementation("top.yukonga.miuix.kmp:miuix-nav:<version>")
```

## Basic usage

```tsx
type Route = { name: "home" } | { name: "detail"; id: string };

function App() {
  const nav = useNavController<Route>({ name: "home" });

  return (
    <NavDisplay
      controller={nav}
      entryProvider={(route) =>
        route.name === "home" ? (
          <HomeScreen onOpen={(id) => nav.push({ name: "detail", id })} />
        ) : (
          <DetailScreen id={route.id} onBack={() => nav.pop()} />
        )
      }
    />
  );
}
```

`rememberNavBackStack` on upstream returns a `NavBackStack` (`SnapshotStateList<NavKey>`). On Web, `useNavController` (also aliased as `rememberNavBackStack`) provides `push`, `pop`, `replace`, `popToRoot`, `backStack`, `current`, and `canPop`.

> **Warning:**
> On upstream Compose, `rememberNavBackStack` is `inline fun <reified T : NavKey>`. Pass the route **supertype** as the explicit type argument — `rememberNavBackStack<Route>(Route.Home)` — so the whole sealed hierarchy is serializable.

## Continuous push and pop

Because the stack is driven by one float (`animatedDepth`), pushing or popping several entries animates smoothly instead of collapsing into a hard swap.

## Transitions

A built-in preset library is available as `NavTransitions`:

| Preset                   | Description |
| :----------------------- | :---------- |
| `MiuixDefault` (default) | Full-width slide + quarter-width parallax + light covered alpha falloff |
| `Modal`                  | Bottom-up slide; lower layer stays visible |
| `Expansion`              | Expands the component bound to the destination route into a page |
| `None`                   | Instant, no animation |

Set a transition preset on `NavDisplay`:

```tsx
<NavDisplay
  controller={nav}
  transition={NavTransitions.MiuixDefault}
  entryProvider={...}
/>
```

## Component expansion

Use `NavTransitions.Expansion` globally or per entry on upstream to bind a source component to its destination route and expand seamlessly into a page.
