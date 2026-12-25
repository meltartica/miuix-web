import React, { useMemo } from "react";
import {
  Card,
  darkColorScheme,
  lightColorScheme,
  type MiuixColors,
  platformDynamicColors,
  SmallTitle,
  SquircleSurface,
  Text,
  useMiuixTheme,
} from "miuix-web";

interface ColorBlockData {
  displayName: string;
  surfaceColor: string;
  textColor: string;
}

const RAW_SLOTS: Array<[keyof MiuixColors, string]> = [
  ["primary", "Primary"],
  ["onPrimary", "On Primary"],
  ["primaryVariant", "Primary Variant"],
  ["onPrimaryVariant", "On Primary Variant"],
  ["error", "Error"],
  ["onError", "On Error"],
  ["errorContainer", "Error Container"],
  ["onErrorContainer", "On Error Container"],
  ["disabledPrimary", "Disabled Primary"],
  ["disabledOnPrimary", "Disabled On Primary"],
  ["disabledPrimaryButton", "Disabled Primary Button"],
  ["disabledOnPrimaryButton", "Disabled On Primary Button"],
  ["disabledPrimarySlider", "Disabled Primary Slider"],
  ["primaryContainer", "Primary Container"],
  ["onPrimaryContainer", "On Primary Container"],
  ["secondary", "Secondary"],
  ["onSecondary", "On Secondary"],
  ["secondaryVariant", "Secondary Variant"],
  ["onSecondaryVariant", "On Secondary Variant"],
  ["disabledSecondary", "Disabled Secondary"],
  ["disabledOnSecondary", "Disabled On Secondary"],
  ["disabledSecondaryVariant", "Disabled Secondary Variant"],
  ["disabledOnSecondaryVariant", "Disabled On Secondary Variant"],
  ["secondaryContainer", "Secondary Container"],
  ["onSecondaryContainer", "On Secondary Container"],
  ["secondaryContainerVariant", "Secondary Container Variant"],
  ["onSecondaryContainerVariant", "On Secondary Container Variant"],
  ["tertiaryContainer", "Tertiary Container"],
  ["onTertiaryContainer", "On Tertiary Container"],
  ["tertiaryContainerVariant", "Tertiary Container Variant"],
  ["background", "Background"],
  ["onBackground", "On Background"],
  ["onBackgroundVariant", "On Background Variant"],
  ["surface", "Surface"],
  ["onSurface", "On Surface"],
  ["surfaceVariant", "Surface Variant"],
  ["onSurfaceSecondary", "On Surface Secondary"],
  ["onSurfaceVariantSummary", "On Surface Variant Summary"],
  ["onSurfaceVariantActions", "On Surface Variant Actions"],
  ["disabledOnSurface", "Disabled On Surface"],
  ["surfaceContainer", "Surface Container"],
  ["onSurfaceContainer", "On Surface Container"],
  ["onSurfaceContainerVariant", "On Surface Container Variant"],
  ["surfaceContainerHigh", "Surface Container High"],
  ["onSurfaceContainerHigh", "On Surface Container High"],
  ["surfaceContainerHighest", "Surface Container Highest"],
  ["onSurfaceContainerHighest", "On Surface Container Highest"],
  ["outline", "Outline"],
  ["dividerLine", "Divider Line"],
  ["windowDimming", "Window Dimming"],
  ["sliderKeyPoint", "Slider Key Point"],
  ["sliderKeyPointForeground", "Slider Key Point Foreground"],
];

function relativeLuminance(hexOrRgba: string): number {
  const hex = hexOrRgba.trim();
  let r = 0, g = 0, b = 0;
  if (hex.startsWith("#")) {
    const h = hex.slice(1);
    if (h.length >= 6) {
      r = parseInt(h.slice(0, 2), 16) / 255;
      g = parseInt(h.slice(2, 4), 16) / 255;
      b = parseInt(h.slice(4, 6), 16) / 255;
    }
  } else {
    const m = hex.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/i);
    if (m) {
      r = Number(m[1]) / 255;
      g = Number(m[2]) / 255;
      b = Number(m[3]) / 255;
    }
  }
  const lin = (c: number) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function buildColorBlocks(colors: MiuixColors): ColorBlockData[] {
  const nameToKey = new Map<string, keyof MiuixColors>(
    RAW_SLOTS.map(([key]) => [key, key]),
  );

  return RAW_SLOTS.map(([key, displayName]) => {
    const surfaceColor = String(colors[key]);
    const partnerKeyStr = key.startsWith("on")
      ? key.slice(2, 3).toLowerCase() + key.slice(3)
      : "on" + key.slice(0, 1).toUpperCase() + key.slice(1);
    const partnerKey = nameToKey.get(partnerKeyStr);
    const textColor = partnerKey
      ? String(colors[partnerKey])
      : relativeLuminance(surfaceColor) > 0.5
        ? "#000000"
        : "#FFFFFF";

    return { displayName, surfaceColor, textColor };
  });
}

function ColorPaletteSection({
  title,
  colors,
}: {
  title: string;
  colors: MiuixColors;
}) {
  const blocks = useMemo(() => buildColorBlocks(colors), [colors]);

  return (
    <div className="mb-3">
      <SmallTitle text={title} />
      <Card
        className="mx-3 p-4"
        style={{ backgroundColor: colors.surfaceContainer }}
      >
        <div className="grid grid-cols-2 gap-4">
          {blocks.map((block) => (
            <SquircleSurface
              key={block.displayName}
              cornerRadius={12}
              color={block.surfaceColor}
              borderWidth={1}
              borderColor={block.textColor}
              className="flex h-[100px] items-center justify-center px-3 text-center"
            >
              <Text
                text={block.displayName}
                color={block.textColor}
                variant="body2"
                fontWeight={500}
                className="text-center"
              />
            </SquircleSurface>
          ))}
        </div>
      </Card>
    </div>
  );
}

export function ColorPage() {
  const { colorScheme, keyColor, paletteStyle, colorSpec } = useMiuixTheme();
  const light = useMemo(() => lightColorScheme(), []);
  const dynLight = useMemo(
    () => platformDynamicColors(false, keyColor, paletteStyle, colorSpec),
    [keyColor, paletteStyle, colorSpec],
  );
  const dark = useMemo(() => darkColorScheme(), []);
  const dynDark = useMemo(
    () => platformDynamicColors(true, keyColor, paletteStyle, colorSpec),
    [keyColor, paletteStyle, colorSpec],
  );

  return (
    <div className="pt-1 pb-3">
      <ColorPaletteSection title="Current Theme Colors" colors={colorScheme} />
      <ColorPaletteSection title="Light Theme Colors" colors={light} />
      <ColorPaletteSection title="Dynamic Light Colors" colors={dynLight} />
      <ColorPaletteSection title="Dark Theme Colors" colors={dark} />
      <ColorPaletteSection title="Dynamic Dark Colors" colors={dynDark} />
    </div>
  );
}
