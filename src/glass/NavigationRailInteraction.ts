import { navigationSlotAt } from "./NavigationDragTarget";

/** Measured in the scrolling content's logical coordinates (mirrors `NavigationRailInteraction.kt`). */
export interface NavigationRailSlot {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Tracks slot geometry and hit testing for a glass navigation rail. */
export class NavigationRailInteraction {
  widths: number[];
  readonly contentStart: number;
  readonly endPadding: number;
  readonly slots: NavigationRailSlot[];
  private readonly starts: number[];
  pressedIndex = -1;
  releaseGeneration = 0;

  constructor(widths: number[], contentStart: number, endPadding: number) {
    this.widths = widths;
    this.contentStart = contentStart;
    this.endPadding = endPadding;
    this.slots = widths.map(() => ({ left: 0, top: 0, width: 0, height: 0 }));
    this.starts = new Array(widths.length + 1);
    this.starts[0] = contentStart;
    for (let i = 0; i < widths.length; i++) {
      this.starts[i + 1] = this.starts[i]! + widths[i]!;
    }
  }

  get width(): number {
    return (this.starts[this.starts.length - 1] ?? 0) + this.endPadding;
  }

  updateWidths(widths: number[]): void {
    if (this.widths === widths) return;
    this.widths = widths;
    for (let i = 0; i < widths.length; i++) {
      this.starts[i + 1] = this.starts[i]! + widths[i]!;
    }
  }

  indexAtPoint(x: number, y: number): number {
    let nearest = -1;
    let distance = Number.POSITIVE_INFINITY;
    for (let i = 0; i < this.slots.length; i++) {
      const slot = this.slots[i]!;
      if (x < slot.left || x >= slot.left + slot.width || y < slot.top || y >= slot.top + slot.height) {
        continue;
      }
      const dx = (x - slot.left - slot.width / 2) / Math.max(slot.width, 1);
      const dy = (y - slot.top - slot.height / 2) / Math.max(slot.height, 1);
      const candidate = dx * dx + dy * dy;
      if (candidate < distance) {
        nearest = i;
        distance = candidate;
      }
    }
    return nearest;
  }

  positionAt(index: number, x: number): number {
    const slot = this.slots[index]!;
    const fraction = Math.min(Math.max((x - slot.left) / Math.max(slot.width, 1), 0), 1);
    return (this.starts[index] ?? 0) + fraction * (this.widths[index] ?? 0);
  }

  indexAtPosition(position: number): number {
    if (this.widths.length === 0) return 0;
    const idx = Math.floor(navigationSlotAt(position - this.contentStart, this.widths));
    return Math.min(Math.max(idx, 0), this.widths.length - 1);
  }

  press(index: number): void {
    this.pressedIndex = index;
  }

  release(): void {
    this.pressedIndex = -1;
    this.releaseGeneration++;
  }
}
