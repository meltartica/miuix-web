// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of D:\Dev\Projects\miuix\miuix-material\...\TiltLight.kt

import { useMemo } from "react";
import { useDeviceTilt, type DeviceTilt } from "./DeviceTilt";
import type { EdgeLightSource } from "./EdgeStroke";

/**
 * Returns `base` with its UV position shifted by `tilt` at `sensitivity` fraction of the stroked
 * bounds per radian.
 */
export function withTilt(
  base: EdgeLightSource,
  tilt: DeviceTilt,
  sensitivity = 0.1,
): EdgeLightSource {
  return {
    ...base,
    x: base.x + sensitivity * tilt.roll,
    y: base.y - sensitivity * tilt.pitch,
  };
}

/**
 * Returns `base` shifted by the live device tilt (matching `rememberTiltLight`).
 */
export function useTiltLight(
  base: EdgeLightSource,
  sensitivity = 0.1,
  enableSensor = false,
): EdgeLightSource {
  const tilt = useDeviceTilt(0.15, enableSensor);
  return useMemo(() => withTilt(base, tilt, sensitivity), [base, tilt, sensitivity]);
}

export const rememberTiltLight = useTiltLight;

/**
 * State-style alias matching upstream `rememberTiltLightState`.
 */
export function rememberTiltLightState(
  base: EdgeLightSource,
  sensitivity = 0.1,
  enableSensor = false,
): { readonly value: EdgeLightSource } {
  const value = useTiltLight(base, sensitivity, enableSensor);
  return useMemo(() => ({ value }), [value]);
}
