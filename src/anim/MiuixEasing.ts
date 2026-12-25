export type EasingFunction = (fraction: number) => number;

/**
 * Equivalent to Android AccelerateInterpolator / upstream AccelerateEasing.
 * @param factor Degree to which the animation should be eased (default 1.0).
 */
export function AccelerateEasing(factor = 1.0): EasingFunction {
  const doubleFactor = 2 * factor;
  return (fraction: number) =>
    factor === 1.0 ? fraction * fraction : Math.pow(fraction, doubleFactor);
}

/**
 * Equivalent to Android DecelerateInterpolator / upstream DecelerateEasing.
 * @param factor Degree to which the animation should be eased (default 1.0).
 */
export function DecelerateEasing(factor = 1.0): EasingFunction {
  return (fraction: number) =>
    factor === 1.0
      ? 1.0 - (1.0 - fraction) * (1.0 - fraction)
      : 1.0 - Math.pow(1.0 - fraction, 2 * factor);
}

/**
 * Sinusoidal ease-out curve matching upstream SinOutEasing.
 */
export const SinOutEasing: EasingFunction = (fraction: number) =>
  Math.sin((fraction * Math.PI) / 2);

export interface MiuixSpringSpec<T = number> {
  dampingRatio: number;
  stiffness: number;
  visibilityThreshold?: T;
}

/**
 * Creates a spring specification from damping and response parameters,
 * matching upstream `folmeSpring(damping, response, visibilityThreshold)`.
 */
export function folmeSpring<T = number>(
  damping: number,
  response: number,
  visibilityThreshold?: T,
): MiuixSpringSpec<T> {
  const angularFrequency = (2 * Math.PI) / response;
  const stiffness = angularFrequency * angularFrequency;
  return {
    dampingRatio: damping,
    stiffness,
    visibilityThreshold,
  };
}
