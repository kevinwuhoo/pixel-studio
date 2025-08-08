"use client";
import type { PixelGrid as PixelGridType, Point } from "@/lib/types";
import clsx from "clsx";
import { useEffect, useRef } from "react";

interface PixelGridProps {
  grid: PixelGridType;
  focused: Point | null;
  onFocusMove: (next: Point) => void;
  onPointerCell: (at: Point, isDragging: boolean) => void;
  onKeyApply: (at: Point) => void;
}

export function PixelGrid({
  grid,
  focused,
  onFocusMove,
  onPointerCell,
  onKeyApply,
}: PixelGridProps) {
  const size = grid.length;
  const cellSize = 24;
  const isDraggingRef = useRef(false);

  useEffect(() => {
    function handleUp() {
      isDraggingRef.current = false;
    }
    window.addEventListener("mouseup", handleUp);
    return () => window.removeEventListener("mouseup", handleUp);
  }, []);

  function handleKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (!focused) return;
    const { x, y } = focused;
    const prevent = () => e.preventDefault();
    switch (e.key) {
      case "ArrowUp":
        prevent();
        onFocusMove({ x, y: Math.max(0, y - 1) });
        break;
      case "ArrowDown":
        prevent();
        onFocusMove({ x, y: Math.min(size - 1, y + 1) });
        break;
      case "ArrowLeft":
        prevent();
        onFocusMove({ x: Math.max(0, x - 1), y });
        break;
      case "ArrowRight":
        prevent();
        onFocusMove({ x: Math.min(size - 1, x + 1), y });
        break;
      case " ": // Space
      case "Enter":
        prevent();
        onKeyApply(focused);
        break;
    }
  }

  function onMouseDown(at: Point) {
    isDraggingRef.current = true;
    onPointerCell(at, true);
  }
  function onMouseEnter(at: Point) {
    if (isDraggingRef.current) onPointerCell(at, true);
  }
  function onMouseUp() {
    isDraggingRef.current = false;
  }

  return (
    <div
      role="grid"
      aria-label="Pixel canvas"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className={clsx("pixel-grid")}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${size}, ${cellSize}px)`,
        gridTemplateRows: `repeat(${size}, ${cellSize}px)`,
        gap: 1,
        padding: 8,
        backgroundSize: `${cellSize * 2}px ${cellSize * 2}px`,
      }}
    >
      {grid.map((row, y) =>
        row.map((color, x) => {
          const at: Point = { x, y };
          const isFocused = focused && focused.x === x && focused.y === y;
          return (
            <div
              key={`${x}-${y}`}
              role="gridcell"
              aria-label={`Cell ${x + 1}, ${y + 1}`}
              tabIndex={-1}
              onMouseDown={() => onMouseDown(at)}
              onMouseEnter={() => onMouseEnter(at)}
              onMouseUp={onMouseUp}
              onClick={() => onPointerCell(at, false)}
              style={{
                width: cellSize,
                height: cellSize,
                backgroundColor: color ?? "transparent",
                outline: isFocused ? "2px solid #2563eb" : "1px solid #ddd",
                boxSizing: "border-box",
              }}
            />
          );
        })
      )}
    </div>
  );
}

export default PixelGrid;
