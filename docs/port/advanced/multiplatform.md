# Platform Support

Miuix is a Compose Multiplatform UI framework that supports multiple platforms, allowing you to build applications for different platforms using the same codebase.

> **Upstream Documentation:** [Platform Support](https://compose-miuix-ui.github.io/miuix/guide/multiplatform) · Local preview: `npm run demo:preview` (`http://localhost:4173/`)

## Supported Platforms

Currently, Miuix supports the following platforms:

- **Android**: For Android mobile devices
- **iOS**: For iPhone and iPad devices
- **Desktop (JVM)**: For JVM-based desktop applications
- **WasmJs**: For WebAssembly (Web) environments
- **MacOS**: For native macOS applications
- **Js**: For JavaScript (Web) environments (`miuix-web` targets Web/React)

## Platform Detection and Adaptation

You can use the `platform()` function to detect the current running platform and adjust the UI or functionality accordingly (`platform()` returns `Platform.Js` on `miuix-web`):

```tsx
import { Platform, platform } from "miuix-web";

switch (platform()) {
  case Platform.Android:
    // Android-specific code
    break;
  case Platform.IOS:
    // iOS-specific code
    break;
  case Platform.Desktop:
    // JVM-specific code
    break;
  case Platform.WasmJs:
    // WebAssembly-specific code
    break;
  case Platform.MacOS:
    // macOS-specific code
    break;
  case Platform.Js:
    // JavaScript (Web)-specific code
    break;
}
```

## Device Rounded Corners

Android devices have varying screen corner radii, while other platforms may not have rounded corners. You can use the `getRoundedCorner()` function to retrieve the corner radius of the device (`0` on Web when unavailable):

```tsx
import { getRoundedCorner, Surface } from "miuix-web";

function AdaptiveRoundedComponent() {
  const cornerRadius = getRoundedCorner();
  return (
    <Surface cornerRadius={cornerRadius}>
      {/* Content */}
    </Surface>
  );
}
```
