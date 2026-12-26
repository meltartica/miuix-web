// Copyright 2026, compose-miuix-ui contributors
// SPDX-License-Identifier: Apache-2.0
// 1:1 port of ALL 35 presets from D:\Dev\Projects\miuix\miuix-material\...\GlassStyles.kt

import type { GlassStyle } from "./GlassStyle";

export const GlassStyles = {
  CommonSmallThin: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 2,
      "brightness": 0.24,
      "darker": 0.26,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.15,
      "colorWhite": 0,
      "colorMix": 0.4,
      "colorPow": 1.5,
      "alpha": 1
    },
    "edge": {
      "width": 50,
      "pow": 4,
      "thickness": 60,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 2,
      "strength": 0.6
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.4,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 1.5
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 30,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonSmallNormal: {
    "blend": {
      "curveA": 0,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.15,
      "saturation": 2,
      "brightness": 0.26,
      "darker": 0.26,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0,
      "tint": "rgb(0, 0, 0)",
      "tintStrength": 0.42,
      "colorWhite": 0.15,
      "colorMix": 0.4,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 16,
      "pow": 1.4,
      "thickness": 100,
      "reflectOffset": 1000
    },
    "reflect": {
      "lighten": 0.75,
      "strength": 1.5
    },
    "light": {
      "directionX": 0.6,
      "directionY": -1,
      "directionZ": 0,
      "intensity": 1,
      "oppositeIntensity": 1.4,
      "angleRange": 0.8
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 150,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonSmallRegular: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0.8,
      "curveD": 1.2,
      "amount": 0.24,
      "saturation": 1.4,
      "brightness": 0.14,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 0.9
    },
    "inner": {
      "bottom": 0.01,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.05,
      "colorWhite": 0.3,
      "colorMix": 0.5,
      "colorPow": 1.5,
      "alpha": 1
    },
    "edge": {
      "width": 18,
      "pow": 1.6,
      "thickness": 100,
      "reflectOffset": 110
    },
    "reflect": {
      "lighten": 0.8,
      "strength": 1
    },
    "light": {
      "directionX": -0.5,
      "directionY": 0.5,
      "directionZ": 0,
      "intensity": 1.1,
      "oppositeIntensity": 0.5,
      "angleRange": 0.3
    },
    "refract": {
      "ior": 1.4
    },
    "background": {
      "saturation": 1,
      "brightness": 0.08,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 8,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonSmallSemibold: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 2.6,
      "brightness": 0.22,
      "darker": 0.26,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0,
      "colorWhite": 0,
      "colorMix": 0.4,
      "colorPow": 0.97,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 60,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 2,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.5,
      "directionY": 0.5,
      "directionZ": -0.8,
      "intensity": 1.2,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonSmallBold: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.24,
      "saturation": 1.4,
      "brightness": 0.28,
      "darker": 0.4,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.1,
      "colorWhite": 0.2,
      "colorMix": 0.3,
      "colorPow": 1,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.6,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 2.6,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  CommonMediumThinLow: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 1.5,
      "brightness": 0.2,
      "darker": 0.1,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.05,
      "colorWhite": 0,
      "colorMix": 0.3,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 60,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.6
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.2,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 2
    },
    "background": {
      "saturation": 1,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonMediumThinHigh: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1.6,
      "curveC": 0,
      "curveD": 0.3,
      "amount": 0.2,
      "saturation": 1.5,
      "brightness": 0.24,
      "darker": 0.1,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.1,
      "colorWhite": 0,
      "colorMix": 0.3,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 60,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.6
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 0.9,
      "oppositeIntensity": 0.3,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonMediumRegularLowLight: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 2,
      "brightness": 0.2,
      "darker": 0,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.04,
      "tint": "rgb(230, 230, 230)",
      "tintStrength": 1,
      "colorWhite": 0,
      "colorMix": 1,
      "colorPow": 1,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.4,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonMediumRegularHighLight: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 2,
      "brightness": 0.1,
      "darker": 0,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.02,
      "tint": "rgb(230, 230, 230)",
      "tintStrength": 1,
      "colorWhite": 0,
      "colorMix": 1,
      "colorPow": 1,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.4,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonMediumRegularDark: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 3,
      "brightness": 0.2,
      "darker": 0,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.04,
      "tint": "rgb(15, 15, 15)",
      "tintStrength": 0.4,
      "colorWhite": 0,
      "colorMix": 0.8,
      "colorPow": 1.5,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 2.4,
      "oppositeIntensity": 1.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonMediumBoldLight: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.5,
      "saturation": 1.2,
      "brightness": 0.06,
      "darker": 0.1,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 2,
      "colorWhite": 0,
      "colorMix": 0.3,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 72,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1,
      "oppositeIntensity": 0.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 40,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonMediumBoldDark: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 2,
      "brightness": 0.14,
      "darker": 0.1,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.02,
      "tint": "rgb(69, 69, 69)",
      "tintStrength": 0.6,
      "colorWhite": 0,
      "colorMix": 0.2,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 72,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3,
      "oppositeIntensity": 2,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 40,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonMediumBoldLow: {
    "blend": {
      "curveA": 2,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.2,
      "saturation": 1.2,
      "brightness": 0,
      "darker": 0.4,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.02,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.1,
      "colorWhite": 0.26,
      "colorMix": 0.3,
      "colorPow": 1.8,
      "alpha": 1
    },
    "edge": {
      "width": 50,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1000
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 0.8,
      "oppositeIntensity": 0.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 40,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonLargeRegular: {
    "blend": {
      "curveA": 0,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.15,
      "saturation": 2.2,
      "brightness": 0.08,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.1,
      "colorWhite": 0.15,
      "colorMix": 0.4,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 50,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.6,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.6,
      "oppositeIntensity": 0.8,
      "angleRange": 1
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 80,
      "big": 500
    }
  } satisfies GlassStyle,
  CommonLargeDemibold: {
    "blend": {
      "curveA": 1.55,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.56,
      "saturation": 2,
      "brightness": 0.18,
      "darker": 0.26,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 1,
      "colorWhite": 0.6,
      "colorMix": 0.9,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 50,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.6,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 2,
      "oppositeIntensity": 1,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 50,
      "big": 500
    }
  } satisfies GlassStyle,
  BionicMediumThin: {
    "blend": {
      "curveA": 0,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.15,
      "saturation": 1.4,
      "brightness": 0.08,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.15,
      "colorWhite": 0.15,
      "colorMix": 0.4,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 60,
      "reflectOffset": 1000
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.2,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 2.4,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 40,
      "big": 500
    }
  } satisfies GlassStyle,
  BionicMediumNormal: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.24,
      "saturation": 1.4,
      "brightness": -0.02,
      "darker": 0.3,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.1,
      "colorWhite": 0.2,
      "colorMix": 0.3,
      "colorPow": 1,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.6,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 2.6,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  BionicMediumNormalMotion: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.24,
      "saturation": 1.4,
      "brightness": -0.02,
      "darker": 0.3,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.1,
      "colorWhite": 0.2,
      "colorMix": 0.3,
      "colorPow": 1,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.6,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 2.6,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  BionicMediumRegular: {
    "blend": {
      "curveA": 0.78,
      "curveB": 0.36,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.3,
      "saturation": 1.8,
      "brightness": -0.18,
      "darker": 0.1,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.1,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.15,
      "colorWhite": 0.16,
      "colorMix": 0.3,
      "colorPow": 1.1,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 2.6,
      "oppositeIntensity": 1.2,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 2,
      "brightness": -0.2,
      "burn": 1,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  BionicMediumDemiboldMotion: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.2,
      "saturation": 2,
      "brightness": -0.02,
      "darker": 0.3,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 0.2,
      "colorWhite": 0,
      "colorMix": 0.2,
      "colorPow": 0.4,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3,
      "oppositeIntensity": 2,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 2.6,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  BionicMediumSemiboldMotion: {
    "blend": {
      "curveA": 1.3,
      "curveB": 0.64,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.52,
      "saturation": 2,
      "brightness": -0.02,
      "darker": 0.3,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(255, 255, 255)",
      "tintStrength": 1.4,
      "colorWhite": 0.15,
      "colorMix": 0.9,
      "colorPow": 0.4,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3,
      "oppositeIntensity": 2,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 2.6,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  TintPurple: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1.2,
      "curveC": 0.06,
      "curveD": 1,
      "amount": 0.3,
      "saturation": 1,
      "brightness": 0.6,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0,
      "tint": "rgb(112, 94, 255)",
      "tintStrength": 0.6,
      "colorWhite": 0.5,
      "colorMix": 0.8,
      "colorPow": 1.6,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.6
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.4,
      "oppositeIntensity": 1,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  TintOrange: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1.2,
      "curveC": 0.06,
      "curveD": 1,
      "amount": 0.3,
      "saturation": 1,
      "brightness": 0.6,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0,
      "tint": "rgb(252, 105, 38)",
      "tintStrength": 0.6,
      "colorWhite": 0.5,
      "colorMix": 0.8,
      "colorPow": 1.6,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.6
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1,
      "oppositeIntensity": 0.8,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  TintBlue: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1.2,
      "curveC": 0.06,
      "curveD": 1,
      "amount": 0.3,
      "saturation": 1,
      "brightness": 0.6,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(89, 115, 166)",
      "tintStrength": 0.8,
      "colorWhite": 0.5,
      "colorMix": 0.6,
      "colorPow": 1.45,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 0.75,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.4,
      "oppositeIntensity": 1,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  TintYellow: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1.2,
      "curveC": 0.06,
      "curveD": 1,
      "amount": 0.3,
      "saturation": 1,
      "brightness": 0.6,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(252, 199, 38)",
      "tintStrength": 0.6,
      "colorWhite": 0.5,
      "colorMix": 0.6,
      "colorPow": 1.45,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 0.75,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1,
      "oppositeIntensity": 0.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  TintBrown: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1.2,
      "curveC": 0.06,
      "curveD": 1,
      "amount": 0.3,
      "saturation": 2,
      "brightness": 0.6,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(97, 66, 56)",
      "tintStrength": 0.8,
      "colorWhite": 0.5,
      "colorMix": 0.6,
      "colorPow": 1.45,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 0.75,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.8,
      "oppositeIntensity": 1.2,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 36,
      "big": 500
    }
  } satisfies GlassStyle,
  TintBlackThin: {
    "blend": {
      "curveA": 0,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.15,
      "saturation": 2,
      "brightness": 0.18,
      "darker": 0.26,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.05,
      "tint": "rgb(0, 0, 0)",
      "tintStrength": 0.3,
      "colorWhite": 0.15,
      "colorMix": 0.4,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 50,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.6,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 2,
      "oppositeIntensity": 1.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 50,
      "big": 500
    }
  } satisfies GlassStyle,
  TintBlackNormal: {
    "blend": {
      "curveA": 0,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.15,
      "saturation": 2,
      "brightness": 0.3,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.02,
      "tint": "rgb(15, 15, 15)",
      "tintStrength": 0.5,
      "colorWhite": 0.15,
      "colorMix": 0.4,
      "colorPow": 1.36,
      "alpha": 1
    },
    "edge": {
      "width": 72,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1000
    },
    "reflect": {
      "lighten": 1.4,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 2.6,
      "oppositeIntensity": 1.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 3,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 40,
      "big": 500
    }
  } satisfies GlassStyle,
  TintBlackRegular: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.2,
      "saturation": 1.4,
      "brightness": 0.1,
      "darker": 0.3,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.02,
      "tint": "rgb(15, 15, 15)",
      "tintStrength": 0.7,
      "colorWhite": 0.2,
      "colorMix": 0.3,
      "colorPow": 1,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3.4,
      "oppositeIntensity": 2.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 4,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  TintBlackDemibold: {
    "blend": {
      "curveA": 0,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.15,
      "saturation": 3,
      "brightness": 0.3,
      "darker": 0.2,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0,
      "tint": "rgb(15, 15, 15)",
      "tintStrength": 0.6,
      "colorWhite": 0.15,
      "colorMix": 0.4,
      "colorPow": 1.36,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1000
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 0.6
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3,
      "oppositeIntensity": 2,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 40,
      "big": 500
    }
  } satisfies GlassStyle,
  TintBlackHeavy: {
    "blend": {
      "curveA": 2,
      "curveB": 2,
      "curveC": 0.5,
      "curveD": 0.8,
      "amount": 0.2,
      "saturation": 1.2,
      "brightness": 0,
      "darker": 0.4,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.02,
      "tint": "rgb(15, 15, 15)",
      "tintStrength": 0.4,
      "colorWhite": 0.26,
      "colorMix": 0.3,
      "colorPow": 1.8,
      "alpha": 1
    },
    "edge": {
      "width": 72,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1000
    },
    "reflect": {
      "lighten": 1,
      "strength": 0.8
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1.6,
      "oppositeIntensity": 1,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 3
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 40,
      "big": 500
    }
  } satisfies GlassStyle,
  TintRedMotion: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.8,
      "saturation": 2,
      "brightness": 0.2,
      "darker": 0.6,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.06,
      "tint": "rgb(255, 79, 69)",
      "tintStrength": 1,
      "colorWhite": 0.3,
      "colorMix": 1,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3,
      "oppositeIntensity": 1,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  TintGreenMotion: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.8,
      "saturation": 2,
      "brightness": 0.2,
      "darker": 0.6,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.06,
      "tint": "rgb(64, 214, 89)",
      "tintStrength": 1,
      "colorWhite": 0.3,
      "colorMix": 1,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3,
      "oppositeIntensity": 1,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  TintBlueMotion: {
    "blend": {
      "curveA": 0.42,
      "curveB": 0.22,
      "curveC": 0.24,
      "curveD": 0,
      "amount": 0.8,
      "saturation": 2,
      "brightness": 0.2,
      "darker": 0.6,
      "darkerStart": 0.6,
      "darkerEnd": 1
    },
    "inner": {
      "bottom": 0.06,
      "tint": "rgb(51, 130, 255)",
      "tintStrength": 1,
      "colorWhite": 0.3,
      "colorMix": 1,
      "colorPow": 1.2,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 80,
      "reflectOffset": 1200
    },
    "reflect": {
      "lighten": 1.2,
      "strength": 1
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 3,
      "oppositeIntensity": 1,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 4
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 120,
      "big": 120
    }
  } satisfies GlassStyle,
  TintBlueNormal: {
    "blend": {
      "curveA": 0.5,
      "curveB": 1,
      "curveC": 0,
      "curveD": 1,
      "amount": 0.2,
      "saturation": 2,
      "brightness": 1,
      "darker": 0,
      "darkerStart": 0.6,
      "darkerEnd": 0.8
    },
    "inner": {
      "bottom": 0,
      "tint": "rgb(51, 130, 255)",
      "tintStrength": 1.5,
      "colorWhite": 0,
      "colorMix": 0.4,
      "colorPow": 0.92,
      "alpha": 1
    },
    "edge": {
      "width": 60,
      "pow": 4,
      "thickness": 60,
      "reflectOffset": 600
    },
    "reflect": {
      "lighten": 2,
      "strength": 0.6
    },
    "light": {
      "directionX": -0.4,
      "directionY": 0.6,
      "directionZ": -0.8,
      "intensity": 1,
      "oppositeIntensity": 0.6,
      "angleRange": 1.4
    },
    "refract": {
      "ior": 1.5
    },
    "background": {
      "saturation": 0,
      "brightness": 0,
      "burn": 0,
      "unShade": 0
    },
    "blur": {
      "small": 30,
      "big": 500
    }
  } satisfies GlassStyle,
  forTheme(isDark: boolean, light: GlassStyle, dark: GlassStyle): GlassStyle {
    return isDark ? dark : light;
  },
} as const;

export type GlassStylePresetName = Exclude<keyof typeof GlassStyles, "forTheme">;
