"use client";
import { useEffect } from "react";
import { ColorHex, DEFAULT_PALETTE, ToolMode } from "@/lib/types";

interface Options {
  onTool: (mode: ToolMode) => void;
  onPaletteIndex: (idx: number) => void;
}

export function useKeyboardShortcuts({ onTool, onPaletteIndex }: Options) {
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target && (e.target as HTMLElement).tagName === "INPUT") return;
      if (e.metaKey || e.ctrlKey) return; // leave undo/redo to browser/app
      const key = e.key.toLowerCase();
      if (key === "p") onTool("pencil");
      if (key === "e") onTool("eraser");
      if (key === "i") onTool("eyedropper");
      if (/^[1-9]$/.test(key)) {
        const idx = Number(key) - 1;
        onPaletteIndex(idx);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onTool, onPaletteIndex]);
}

export default useKeyboardShortcuts;
