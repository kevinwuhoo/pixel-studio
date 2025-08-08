import { PixelGrid, Point, ColorHex } from "./types";

export interface StrokeChange {
  at: Point;
  color: ColorHex | null;
}

// Immutably apply a list of cell changes to the grid
export function applyStroke(
  grid: PixelGrid,
  _changes: StrokeChange[]
): PixelGrid {
  // TODO: Implement immutable application of a stroke to the grid.
  // Return a new grid with cells in `_changes` updated to their new color (or null).
  // Keep within bounds and avoid mutating the input `grid`.
  return grid;
}
