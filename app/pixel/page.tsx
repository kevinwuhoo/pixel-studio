"use client";
import { useCallback, useRef, useState } from "react";
import { Palette } from "@/components/Palette";
import { PixelGrid as GridComp } from "@/components/PixelGrid";
import { ToolBar } from "@/components/ToolBar";
import { applyStroke } from "@/lib/applyStroke";
import { exportToPng } from "@/lib/exportToPng";
import { DEFAULT_PALETTE, Point, ToolMode, createEmptyGrid } from "@/lib/types";
import usePixelHistory from "@/hooks/usePixelHistory";
import { useKeyboardShortcuts } from "@/hooks/useKeyboardShortcuts";

export default function PixelPage() {
  const { state, commit, undo, redo, canUndo, canRedo } = usePixelHistory(
    createEmptyGrid(),
    10
  );
  const [tool, setTool] = useState<ToolMode>("pencil");
  const [color, setColor] = useState(DEFAULT_PALETTE[2]);
  const [focused, setFocused] = useState<Point | null>({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  useKeyboardShortcuts({
    onTool: setTool,
    onPaletteIndex: (idx) => {
      const c = DEFAULT_PALETTE[idx];
      if (c) setColor(c);
    },
  });

  const onPointerCell = useCallback(
    (at: Point, isDragging: boolean) => {
      setFocused(at);
      isDraggingRef.current = isDragging;
      const current = state.present;
      if (tool === "eyedropper") {
        const picked = current[at.y][at.x];
        if (picked) {
          setColor(picked);
          setTool("pencil");
        } else {
          setTool("eraser");
        }
        return;
      }
      const changes = [{ at, color: tool === "pencil" ? color : null }];
      const next = applyStroke(current, changes);
      if (next !== current) commit(next);
    },
    [state.present, tool, color, commit]
  );

  const onKeyApply = useCallback(
    (at: Point) => {
      onPointerCell(at, false);
    },
    [onPointerCell]
  );

  const onExport = useCallback(
    () => exportToPng(state.present, 16),
    [state.present]
  );

  return (
    <div style={{ display: "grid", gap: 16, padding: 16 }}>
      <h1>Pixel Art Studio Lite</h1>
      <ToolBar
        currentTool={tool}
        canUndo={canUndo}
        canRedo={canRedo}
        onSetTool={setTool}
        onUndo={undo}
        onRedo={redo}
        onExport={onExport}
      />
      <div
        style={{
          display: "flex",
          gap: 16,
          alignItems: "flex-start",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "grid", gap: 8 }}>
          <GridComp
            grid={state.present}
            focused={focused}
            onFocusMove={setFocused}
            onPointerCell={onPointerCell}
            onKeyApply={onKeyApply}
          />
          <div style={{ fontSize: 12, color: "#555" }}>
            Shortcuts: P (Pencil), E (Eraser), I (Eyedropper), 1–9 (Palette)
          </div>
        </div>
        <div style={{ display: "grid", gap: 8 }}>
          <div>
            <strong>Palette</strong>
          </div>
          <Palette activeColor={color} onSelect={setColor} />
        </div>
      </div>
    </div>
  );
}
