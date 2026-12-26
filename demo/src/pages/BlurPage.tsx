// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
import React, { useState } from "react";
import {
  BlurDefaults,
  BlurSurface,
  Card,
  EdgeStrokeOverlay,
  EdgeStrokes,
  GlassDropdownPreference,
  HorizontalDivider,
  ProgressiveBlur,
  SliderPreference,
  SmallTitle,
  SwitchPreference,
  Text,
  useMiuixTheme,
  useTiltLight,
  type BlendColorEntry,
} from "miuix-web";
import { BlurBackground } from "../components/BlurBackground";
import background from "../assets/blur_test.webp";

// ColorBlendToken.kt stores ARGB. Web colors use the alpha byte last.
const blends: Record<string, BlendColorEntry[][]> = {
  "Info Thin": [
    [{ color: "#1E1E1E80", mode: "PlusLighter" }],
    [{ color: "#1E1E1E80", mode: "PlusDarker" }],
  ],
  "Info Regular": [
    [{ color: "#141414B3", mode: "PlusLighter" }],
    [{ color: "#141414B3", mode: "PlusDarker" }],
  ],
  "Colored Thin": [
    [
      { color: "#1C1C1C99", mode: "Overlay" },
      { color: "#2B2B2B80", mode: "SoftLight" },
    ],
    [
      { color: "#9C9C9C1A", mode: "ColorBurn" },
      { color: "#7A7A7A33", mode: "PlusDarker" },
    ],
  ],
  "Colored Regular": [
    [
      { color: "#3F3F3F80", mode: "Overlay" },
      { color: "#E6E6E61C", mode: "PlusLighter" },
    ],
    [
      { color: "#00000070", mode: "Overlay" },
      { color: "#00000014", mode: "SrcOver" },
    ],
  ],
  "Colored Thick": [
    [
      { color: "#BDBDBDE6", mode: "Overlay" },
      { color: "#2B2B2B99", mode: "ColorDodge" },
      { color: "#9C9C9C33", mode: "SrcOver" },
    ],
    [
      { color: "#7A7A7A66", mode: "ColorBurn" },
      { color: "#74747433", mode: "Overlay" },
      { color: "#2B2B2B32", mode: "SrcOver" },
    ],
  ],
  "Pured Regular": [
    [
      { color: "#0034F934", mode: "Overlay" },
      { color: "#FFFFFFB3", mode: "HardLight" },
    ],
    [
      { color: "#00000075", mode: "ColorBurn" },
      { color: "#00000052", mode: "SrcOver" },
    ],
  ],
  "Pured Thick": [
    [
      { color: "#0000004D", mode: "Overlay" },
      { color: "#00000080", mode: "SrcOver" },
    ],
    [
      { color: "#0000004C", mode: "ColorBurn" },
      { color: "#03030380", mode: "SrcOver" },
    ],
  ],
  "Overlay Thin": [
    [
      { color: "#A9A9A94D", mode: "Luminosity" },
      { color: "#9C9C9C1A", mode: "PlusDarker" },
    ],
    [
      { color: "#A9A9A94D", mode: "Luminosity" },
      { color: "#9C9C9C1A", mode: "PlusDarker" },
    ],
  ],
  "Overlay Thick": [
    [
      { color: "#A8A8A8A8", mode: "Luminosity" },
      { color: "#9A9A9AFF", mode: "Overlay" },
    ],
    [
      { color: "#A8A8A866", mode: "Luminosity" },
      { color: "#9C9C9C99", mode: "PlusDarker" },
    ],
  ],
};
const logo: BlendColorEntry[][] = [
  [
    { color: "#4a4a4acc", mode: "ColorBurn" },
    { color: "#4f4f4fff", mode: "LinearLight" },
    { color: "#1af200ff", mode: "Lab" },
  ],
  [
    { color: "#a1a1a1e6", mode: "ColorDodge" },
    { color: "#e6e6e64d", mode: "LinearLight" },
    { color: "#1af500ff", mode: "Lab" },
  ],
];
const directions = ["top", "bottom", "left", "right"] as const;
const containers = ["Disabled", "Large Container", "Medium Container", "Small Container"];
// SVG images cannot inherit the page's bundled MiSans font. Rasterize
// the two glyph runs at device resolution before masking the backdrop.
function useLogoMask(enabled: boolean) {
  const [mask, setMask] = useState<string>();
  React.useEffect(() => {
    if (!enabled) return;
    let active = true;
    const font = '900 32px "MiSans Latin", sans-serif';
    const draw = () => {
      if (!active) return;
      const canvas = document.createElement("canvas");
      const scale = Math.max(2, window.devicePixelRatio);
      canvas.width = 380 * scale;
      canvas.height = 100 * scale;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.scale(scale, scale);
      ctx.font = font;
      ctx.textAlign = "center";
      ctx.lineWidth = 1.65;
      ctx.lineJoin = "round";
      for (const [i, line] of ["Foreground Blur", "Miuix Demo"].entries()) {
        const y = 41 + 42 * i;
        ctx.strokeText(line, 190, y);
        ctx.fillText(line, 190, y);
      }
      setMask(`url("${canvas.toDataURL()}") center / contain no-repeat`);
    };
    document.fonts.load(font).then(draw, draw);
    return () => { active = false; };
  }, [enabled]);
  return mask;
}

function Control({
  title,
  value,
  set,
  min = 0,
  max = 1,
  digits = 2,
  last = false,
}: {
  title: string;
  value: number;
  set: (v: number) => void;
  min?: number;
  max?: number;
  digits?: number;
  last?: boolean;
}) {
  const n = Math.trunc(Math.fround(Math.fround(value) * 10 ** digits)) / 10 ** digits;
  return (
    <SliderPreference
      title={title}
      value={value}
      min={min}
      max={max}
      onValueChange={set}
      insideMargin={last ? undefined : "16px 16px 0"}
      valueText={digits && Number.isInteger(n) ? n.toFixed(1) : String(n)}
    />
  );
}

export function BlurPage({ kind }: { kind: "textureBlur" | "foregroundBlur" | "progressiveBlur" }) {
  const { resolvedDark } = useMiuixTheme();
  const progressive = kind === "progressiveBlur";
  const foreground = kind === "foregroundBlur";
  const mask = useLogoMask(foreground);
  const [radius, setRadius] = useState(progressive ? 20 : foreground ? 100 : 40);
  const [noise, setNoise] = useState<number>(
    progressive ? BlurDefaults.ProgressiveNoiseCoefficient : BlurDefaults.NoiseCoefficient,
  );
  const [brightness, setBrightness] = useState(0),
    [contrast, setContrast] = useState(1),
    [saturation, setSaturation] = useState(1);
  const [start, setStart] = useState(0),
    [end, setEnd] = useState(1),
    [curve, setCurve] = useState(1);
  const [direction, setDirection] = useState(0),
    [edge, setEdge] = useState(3);
  const [os, setOs] = useState(1),
    [dynamic, setDynamic] = useState(true);
  const [blend, setBlend] = useState(progressive ? 0 : foreground ? 1 : 5);
  const choices = foreground
    ? [
        "None",
        "Logo Blend",
        "Colored Thin",
        "Colored Regular",
        "Colored Thick",
        "Pured Regular",
        "Overlay Thin",
        "Info Colored",
      ]
    : ["None", ...Object.keys(blends)];
  const name = choices[blend];
  const theme = Number(resolvedDark);
  const blendColors: BlendColorEntry[] =
    name === "Logo Blend"
      ? logo[theme]
      : name === "Info Colored"
        ? [
            { color: "#9C27B0FF", mode: "ColorDodge" },
            { color: "#FFFFFF0F", mode: "PlusLighter" },
          ]
        : (blends[name]?.[theme] ?? []);
  const colors = { brightness, contrast, saturation, blendColors };
  const stroke = (
    resolvedDark
      ? [EdgeStrokes.BigDark, EdgeStrokes.MiddleDark, EdgeStrokes.SmallDark]
      : [EdgeStrokes.BigLight, EdgeStrokes.MiddleLight, EdgeStrokes.SmallLight]
  )[Math.max(0, edge - 1)];
  const secondary = useTiltLight(stroke.secondary, 0.12, kind === "textureBlur" && edge > 0);
  const primary = useTiltLight(stroke.primary, 0.15, kind === "textureBlur" && edge > 0);
  return (
    <div className="p-3">
      <Card className="mb-3">
        <div className="relative flex h-[280px] items-center justify-center">
          {foreground ? (
            <BlurBackground dark={resolvedDark} dynamic={dynamic} os3={os === 1} />
          ) : (
            <img src={background} alt="" className="absolute inset-0 size-full object-cover" />
          )}
          {progressive ? (
            <ProgressiveBlur
              direction={directions[direction]}
              blurRadius={radius}
              noiseCoefficient={noise}
              startFraction={start}
              endFraction={end}
              curve={curve}
              colors={colors}
              className="flex size-full items-center justify-center text-center leading-[21px] whitespace-pre-line"
            >
              <Text
                variant="headline2"
                color="white"
                text={`Progressive Blur\n${["Top", "Bottom", "Left", "Right"][direction]} | R=${Math.trunc(radius)} | ${name}`}
              />
            </ProgressiveBlur>
          ) : foreground ? (
            <BlurSurface
              blurRadius={radius}
              noiseCoefficient={noise}
              colors={colors}
              style={{ mask, WebkitMask: mask, visibility: mask ? "visible" : "hidden" }}
              className="relative h-[100px] w-full"
            >
              <span className="sr-only">Foreground Blur Miuix Demo</span>
            </BlurSurface>
          ) : (
            <BlurSurface
              blurRadius={radius}
              noiseCoefficient={noise}
              colors={colors}
              cornerRadius={24}
              className="relative flex h-[140px] w-4/5 flex-col items-center justify-center gap-1 leading-[1.33]"
            >
              <Text variant="headline2" text={`Texture Blur | R=${Math.trunc(radius)}`} />
              <Text
                variant="body2"
                color="var(--miuix-on-surface-variant-actions)"
                text={name + " | " + containers[edge]}
              />
              {edge > 0 && <EdgeStrokeOverlay stroke={{ ...stroke, primary, secondary }} cornerRadius={24} />}
            </BlurSurface>
          )}
        </div>
      </Card>
      <SmallTitle text="Settings" insideMargin="8px 16px" />
      <Card>
        {progressive && (
          <GlassDropdownPreference
            title="Direction"
            items={["Top", "Bottom", "Left", "Right"]}
            selectedIndex={direction}
            onSelectedIndexChange={setDirection}
          />
        )}
        {foreground && (
          <GlassDropdownPreference
            title="Effect Variant"
            items={["OS2", "OS3"]}
            selectedIndex={os}
            onSelectedIndexChange={setOs}
          />
        )}
        <GlassDropdownPreference
          title="Blend Mode"
          items={choices}
          selectedIndex={blend}
          onSelectedIndexChange={setBlend}
        />
        {kind === "textureBlur" && (
          <GlassDropdownPreference
            title="Edge Stroke"
            items={containers}
            selectedIndex={edge}
            onSelectedIndexChange={setEdge}
          />
        )}
        {foreground && (
          <SwitchPreference title="Dynamic Background" checked={dynamic} onCheckedChange={setDynamic} />
        )}
        <HorizontalDivider inset={16} />
        <Control
          title="Blur Radius"
          value={radius}
          max={progressive ? 50 : 100}
          digits={0}
          set={setRadius}
        />
        <Control title="Noise" value={noise} max={0.1} digits={4} set={setNoise} />
        {progressive ? (
          <>
            <Control title="Start" value={start} set={setStart} />
            <Control title="End" value={end} set={setEnd} />
            <Control title="Curve" value={curve} set={setCurve} min={0.25} max={3} last />
          </>
        ) : (
          <>
            <Control title="Brightness" value={brightness} set={setBrightness} min={-1} />
            <Control title="Contrast" value={contrast} max={3} set={setContrast} />
            <Control title="Saturation" value={saturation} max={3} set={setSaturation} last />
          </>
        )}
      </Card>
    </div>
  );
}
