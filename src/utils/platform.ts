export type PlatformType = "Android" | "IOS" | "Desktop" | "WasmJs" | "MacOS" | "Js";

export const Platform = {
  Android: "Android" as const,
  IOS: "IOS" as const,
  Desktop: "Desktop" as const,
  WasmJs: "WasmJs" as const,
  MacOS: "MacOS" as const,
  Js: "Js" as const,
};

export function platform(): PlatformType {
  return Platform.Js;
}

export function getRoundedCorner(): number {
  return 0;
}
