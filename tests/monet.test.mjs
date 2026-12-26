import assert from "node:assert/strict";
import test from "node:test";
import { monetColorScheme } from "../dist/index.js";

// Reference tones from MaterialKolor 6.1.0 and Miuix MonetMapping.kt.
for (const [paletteStyle, colorSpec, dark, primary, surface] of [
  ["TonalSpot", "Spec2021", false, "#6A5A94", "#FBF4FD"],
  ["TonalSpot", "Spec2025", false, "#695B8D", "#FAF5FB"],
  ["TonalSpot", "Spec2025", true, "#C8BAE6", "#161519"],
  ["Cmf", "Spec2021", true, "#CAB6FF", "#17141E"],
]) {
  test(`${paletteStyle} with ${colorSpec} input, dark=${dark}`, () => {
    const colors = monetColorScheme({ keyColor: "#6750A4", paletteStyle, colorSpec, dark });
    assert.deepEqual([colors.primary, colors.surface], [primary, surface]);
  });
}
