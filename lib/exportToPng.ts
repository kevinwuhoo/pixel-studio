import { PixelGrid, ColorHex } from "./types";

function parseHexColor(hex: ColorHex): {
  r: number;
  g: number;
  b: number;
  a: number;
} {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return { r, g, b, a: 255 };
}

export async function exportToPng(grid: PixelGrid, pixelSize = 16) {
  const size = grid.length;
  const canvas = document.createElement("canvas");
  canvas.width = size * pixelSize;
  canvas.height = size * pixelSize;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const imageData = ctx.createImageData(canvas.width, canvas.height);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const color = grid[y][x];
      if (color == null) continue; // transparent
      const { r, g, b, a } = parseHexColor(color);
      for (let py = 0; py < pixelSize; py++) {
        for (let px = 0; px < pixelSize; px++) {
          const dx = x * pixelSize + px;
          const dy = y * pixelSize + py;
          const idx = (dy * canvas.width + dx) * 4;
          imageData.data[idx] = r;
          imageData.data[idx + 1] = g;
          imageData.data[idx + 2] = b;
          imageData.data[idx + 3] = a;
        }
      }
    }
  }
  ctx.putImageData(imageData, 0, 0);

  const link = document.createElement("a");
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  const hh = String(now.getHours()).padStart(2, "0");
  const mi = String(now.getMinutes()).padStart(2, "0");
  link.download = `pixel-art-${yyyy}${mm}${dd}-${hh}${mi}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}
