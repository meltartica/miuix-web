// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// Mirrors D:\Dev\Projects\miuix\miuix-material\...\sensor\DeviceTilt.kt (+ DeviceTilt.skiko.kt)

import { useEffect, useState } from "react";

/**
 * Device tilt as Euler angles plus the screen-plane projection of the unit gravity vector.
 */
export interface DeviceTilt {
  readonly pitch: number;
  readonly roll: number;
  readonly gravityX: number;
  readonly gravityY: number;
}

export const DeviceTiltZero: DeviceTilt = Object.freeze({
  pitch: 0,
  roll: 0,
  gravityX: 0,
  gravityY: 0,
});

export const DeviceTilt = {
  Zero: DeviceTiltZero,
} as const;

const DEG_TO_RAD = Math.PI / 180;

/**
 * Returns a live `DeviceTilt`. Matches upstream `DeviceTilt.skiko.kt` by returning
 * `DeviceTilt.Zero` by default; pass `enableSensor = true` to opt in to browser
 * `DeviceOrientationEvent` updates with exponential low-pass smoothing.
 */
export function useDeviceTilt(smoothing = 0.15, enableSensor = false): DeviceTilt {
  const [tilt, setTilt] = useState<DeviceTilt>(DeviceTiltZero);

  useEffect(() => {
    if (!enableSensor || typeof window === "undefined" || !("DeviceOrientationEvent" in window)) {
      setTilt(DeviceTiltZero);
      return;
    }

    const alpha = Math.max(0.01, Math.min(1, smoothing));
    let pitch = 0;
    let roll = 0;

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.beta == null || e.gamma == null) return;
      const targetPitch = e.beta * DEG_TO_RAD;
      const targetRoll = e.gamma * DEG_TO_RAD;
      pitch += (targetPitch - pitch) * alpha;
      roll += (targetRoll - roll) * alpha;
      const gravityX = Math.sin(roll);
      const gravityY = Math.sin(pitch);
      setTilt({ pitch, roll, gravityX, gravityY });
    };

    window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    return () => window.removeEventListener("deviceorientation", handleOrientation);
  }, [smoothing, enableSensor]);

  return tilt;
}

export const rememberDeviceTilt = useDeviceTilt;
