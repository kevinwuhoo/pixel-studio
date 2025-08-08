"use client";
import { ColorHex, DEFAULT_PALETTE } from "@/lib/types";
import clsx from "clsx";

interface PaletteProps {
  palette?: ColorHex[];
  activeColor: ColorHex | null;
  onSelect: (color: ColorHex) => void;
}

export function Palette({
  palette = DEFAULT_PALETTE,
  activeColor,
  onSelect,
}: PaletteProps) {
  return (
    <div
      aria-label="Color palette"
      className="palette"
      role="list"
      style={{ display: "flex", gap: 8, flexWrap: "wrap" }}
    >
      {palette.slice(0, 12).map((color, idx) => (
        <button
          key={color}
          role="listitem"
          aria-label={`Select color ${color}. Shortcut ${idx + 1}`}
          title={`${color} — ${idx + 1}`}
          onClick={() => onSelect(color)}
          data-active={activeColor === color}
          className={clsx("swatch")}
          style={{
            width: 24,
            height: 24,
            borderRadius: 4,
            border: activeColor === color ? "2px solid #111" : "1px solid #999",
            backgroundColor: color,
          }}
        />
      ))}
    </div>
  );
}

export default Palette;
