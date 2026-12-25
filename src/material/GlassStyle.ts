export interface GlassBlend {
  curveA: number;
  curveB: number;
  curveC: number;
  curveD: number;
  amount: number;
  saturation: number;
  brightness: number;
  darker: number;
  darkerStart: number;
  darkerEnd: number;
}

export interface GlassInner {
  bottom: number;
  tint: string;
  tintStrength: number;
  colorWhite: number;
  colorMix: number;
  colorPow: number;
  alpha: number;
}

export interface GlassEdge {
  width: number;
  pow: number;
  thickness: number;
  reflectOffset: number;
}

export interface GlassReflect {
  lighten: number;
  strength: number;
}

export interface GlassLight {
  directionX: number;
  directionY: number;
  directionZ: number;
  intensity: number;
  oppositeIntensity: number;
  angleRange: number;
}

export interface GlassRefract {
  ior: number;
}

export interface GlassBackground {
  saturation: number;
  brightness: number;
  burn: number;
  unShade: number;
}

export interface GlassBlur {
  small: number;
  big: number;
}

export interface GlassStyle {
  blend: GlassBlend;
  inner: GlassInner;
  edge: GlassEdge;
  reflect: GlassReflect;
  light: GlassLight;
  refract: GlassRefract;
  background: GlassBackground;
  blur: GlassBlur;
}
