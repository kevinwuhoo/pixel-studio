export type ColorHex = `#${string}`;

// 16x16 grid. null = transparent
export type PixelGrid = (ColorHex | null)[][];

export interface Point {
  x: number; // 0..15
  y: number; // 0..15
}

export type ToolMode = "pencil" | "eraser" | "eyedropper";

export interface HistoryState {
  past: PixelGrid[];
  present: PixelGrid;
  future: PixelGrid[];
  capacity: number;
}

export const GRID_SIZE = 16 as const;

// Minimal starter palette; candidates can expand this
export const DEFAULT_PALETTE: ColorHex[] = [
  "#000000", // black
  "#ef4444", // red
  "#f59e0b", // orange
];

export function createEmptyGrid(size: number = GRID_SIZE): PixelGrid {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null)
  );
}
