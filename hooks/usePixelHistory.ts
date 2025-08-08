"use client";
import { useCallback, useMemo, useState } from "react";
import { HistoryState, PixelGrid, createEmptyGrid } from "@/lib/types";

// TODO: Implement a real past/present/future reducer with capacity.
// This stub keeps only the present state so the app runs; undo/redo are no-ops.
export function usePixelHistory(initial?: PixelGrid, capacity: number = 10) {
  const initPresent = useMemo(() => initial ?? createEmptyGrid(), [initial]);
  const [present, setPresent] = useState<PixelGrid>(initPresent);

  const state: HistoryState = useMemo(
    () => ({ past: [], present, future: [], capacity }),
    [present, capacity]
  );

  const commit = useCallback((next: PixelGrid) => setPresent(next), []);
  const undo = useCallback(() => {}, []);
  const redo = useCallback(() => {}, []);
  const reset = useCallback(
    (grid?: PixelGrid) => setPresent(grid ?? createEmptyGrid()),
    []
  );

  return {
    state,
    commit,
    undo,
    redo,
    reset,
    canUndo: false,
    canRedo: false,
  } as const;
}

export default usePixelHistory;
