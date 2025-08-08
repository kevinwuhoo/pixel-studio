## Pixel Art Studio Lite — Take‑Home (Next.js + TypeScript + React)

**Timebox**: Max 2 hours. Aim to complete the Core Scope first; Bonus items are optional.

**AI usage**: You may use AI/LLMs. Be prepared to explain every line you submit and why you chose that approach. We’ll ask you to walk through your code and tradeoffs.

### Overview

Build a small pixel editor where users draw on a 16×16 grid using a color palette. Include pencil, eraser, eyedropper, undo/redo, and keyboard support. Focus on React + TypeScript fundamentals, responsiveness, and accessibility.

### Core Scope (required)

- 16×16 grid, transparent by default (checkerboard background OK).
- Tools: Pencil, Eraser, Eyedropper.
- Palette: starts with 3 colors (black, red, orange). Expand this to at least 8–12 colors; click to select; 1–9 keyboard hotkeys.
- Undo/Redo: bounded history (cap at 10 states is fine). New actions truncate future.
- Keyboard: P/E/I switch tools; arrow keys move focus; Space/Enter apply current tool to focused cell.
- Performance: Painting by dragging should feel responsive. Avoid re‑rendering the entire grid on every move.

### Bonus (optional if time allows or you're feeling ambitious)

- Flood Fill (bucket) using 4‑direction adjacency.
- Export to PNG (transparent background).
- Mirror drawing toggle (horizontal).
- Styling polish: make it pretty with your preferred approach (CSS Modules, Tailwind, or inline styles).
- Tests: add at least 1–2 focused tests.

### What we evaluate

- **Correctness**: Tools behave as specified; undo/redo works; keyboard support; immutable updates.
- **Type safety**: Clear types, no `any`, reducer/actions well‑typed.
- **Architecture**: Separation of pure logic from UI; sensible hooks/components; readable naming.
- **Accessibility & UX**: Roles/labels, focus management, usable keyboard flow.
- **Performance**: Smooth painting; render containment/memoization where relevant.

### Getting started

1. Install deps and run the dev server:
   - `npm install`
   - `npm run dev`
2. Open `http://localhost:3000/pixel`.
3. Implement the TODOs listed below (and in the code).

### Keyboard shortcuts

- P: Pencil, E: Eraser, I: Eyedropper
- 1–9: Select palette color by index
- Arrow keys: Move focus between cells
- Space / Enter: Apply current tool to focused cell
- Cmd/Ctrl+Z: Undo; Shift+Cmd/Ctrl+Z or Cmd/Ctrl+Y: Redo

### Files to focus on (your tasks)

- `hooks/usePixelHistory.ts`: Implement a past/present/future reducer with a capacity (default 10). Support `undo`, `redo`, and `commit(newGrid)` which truncates the future.
- `lib/applyStroke.ts`: Given a grid and a list of cell changes, return a new grid immutably. This powers Pencil and Eraser strokes.
- `app/pixel/page.tsx`: Wire the grid events, tool modes, palette, and history together using the utilities and hooks above.
- Add colors: expand `DEFAULT_PALETTE` in `lib/types.ts` beyond the 3 starter colors.
- Optional bonus: `lib/floodFill.ts`: Implement 4‑directional flood fill.

The following are already provided to save time:

- `components/PixelGrid.tsx`: Renders a 16×16 grid with proper roles and pointer/keyboard plumbing. Emits cell coordinates and drag state via callbacks.
- `components/ToolBar.tsx`: Tool buttons (Pencil, Eraser, Eyedropper), Undo/Redo, Export button.
- `components/Palette.tsx`: Color swatches with selection state and keyboard hints.
- `hooks/useKeyboardShortcuts.ts`: Handles tool and palette shortcuts; exposes events to your page.
- `lib/types.ts`: Shared types for colors, grid, points, tools, and history shape.
- `lib/exportToPng.ts`: Fully implemented utility to export the current grid to a transparent PNG.
- Minimal checkerboard background styles.

### Acceptance criteria

- Clicking/dragging with Pencil paints cells in the active color.
- Clicking/dragging with Eraser sets cells to transparent.
- Eyedropper sets the active color to the clicked cell’s color (if transparent, switch to Eraser).
- Undo/Redo work across actions; history is capped; new actions after undo truncate the future.
- Grid and cells use accessible roles; keyboard flows work; focus ring is visible.
- Painting is responsive and doesn’t re‑render the entire grid on each pixel change.
- Types are strict; no `any`.

### Hints

- Keep pure logic (history, stroke application, flood fill) in `lib/` and `hooks/` so it’s easy to test and reason about.
- Model strokes as arrays of `{ at: Point; color: ColorHex | null }`.
- Consider memoizing individual cells in the grid to contain re‑renders, or batch updates per drag.

### Submission

- Push your changes or send us a link to your repository/branch.
- Include a brief note (in comments or a short README section) on tradeoffs and any bonus items you implemented.

### Appendix: Types

Key shared types are defined in `lib/types.ts` and include:

- `ColorHex`: a hex color string like `#RRGGBB`
- `PixelGrid`: a 16×16 array of `ColorHex | null` (null = transparent)
- `Point`: `{ x: number; y: number }` with 0‑based indices
- `ToolMode`: `'pencil' | 'eraser' | 'eyedropper'`
- `HistoryState`: `{ past: PixelGrid[]; present: PixelGrid; future: PixelGrid[]; capacity: number }`
