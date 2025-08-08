"use client";
import { ToolMode } from "@/lib/types";

interface ToolBarProps {
  currentTool: ToolMode;
  canUndo: boolean;
  canRedo: boolean;
  onSetTool: (mode: ToolMode) => void;
  onUndo: () => void;
  onRedo: () => void;
  onExport?: () => void;
}

export function ToolBar({
  currentTool,
  canUndo,
  canRedo,
  onSetTool,
  onUndo,
  onRedo,
  onExport,
}: ToolBarProps) {
  return (
    <div
      aria-label="Tools"
      role="toolbar"
      style={{
        display: "flex",
        gap: 8,
        alignItems: "center",
        flexWrap: "wrap",
      }}
    >
      <button
        aria-pressed={currentTool === "pencil"}
        onClick={() => onSetTool("pencil")}
        title="Pencil (P)"
      >
        ✏️ Pencil
      </button>
      <button
        aria-pressed={currentTool === "eraser"}
        onClick={() => onSetTool("eraser")}
        title="Eraser (E)"
      >
        🩹 Eraser
      </button>
      <button
        aria-pressed={currentTool === "eyedropper"}
        onClick={() => onSetTool("eyedropper")}
        title="Eyedropper (I)"
      >
        👁️ Eyedropper
      </button>
      <span style={{ width: 16 }} />
      <button onClick={onUndo} disabled={!canUndo} title="Undo (Cmd/Ctrl+Z)">
        ↩︎ Undo
      </button>
      <button
        onClick={onRedo}
        disabled={!canRedo}
        title="Redo (Shift+Cmd/Ctrl+Z or Cmd/Ctrl+Y)"
      >
        ↪︎ Redo
      </button>
      {onExport && (
        <>
          <span style={{ width: 16 }} />
          <button onClick={onExport} title="Export PNG">
            ⬇︎ Export
          </button>
        </>
      )}
    </div>
  );
}

export default ToolBar;
