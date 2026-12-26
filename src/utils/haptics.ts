// Browser vibration only supports durations. Approximate Compose feedback by intent.
const durations = { toggleOn: 10, toggleOff: 6, tick: 5, context: 12, confirm: 10, threshold: 8, longPress: 15 };

export function haptic(effect: keyof typeof durations) {
  if (typeof navigator !== "undefined") navigator.vibrate?.(durations[effect]);
}
