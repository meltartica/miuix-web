// Keep quick taps visible for MiuixIndication's 200 ms release hold.
const releases = new WeakMap<HTMLElement, number>();

export function holdToggleFeedback(element: HTMLElement) {
  window.clearTimeout(releases.get(element));
  element.dataset.toggleHeld = "";
  releases.set(element, window.setTimeout(() => {
    delete element.dataset.toggleHeld;
    releases.delete(element);
  }, 200));
}
