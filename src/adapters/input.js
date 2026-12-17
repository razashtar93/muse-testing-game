// Adapter: input. Mouse, touch and keyboard all become one
// simple "move to x" / "press" signal for the core game.
import { GAME_WIDTH } from "../core/game.js";

export function attachInput(canvas, { onMove, onPress }) {
  const toGameX = (clientX) => {
    const rect = canvas.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * GAME_WIDTH;
  };

  canvas.addEventListener("pointermove", (e) => onMove(toGameX(e.clientX)));
  canvas.addEventListener("pointerdown", (e) => {
    onMove(toGameX(e.clientX));
    onPress();
  });

  let keys = new Set();
  window.addEventListener("keydown", (e) => {
    keys.add(e.key);
    if (e.key === " " || e.key === "Enter") onPress();
  });
  window.addEventListener("keyup", (e) => keys.delete(e.key));

  return {
    keyboardDirection() {
      if (keys.has("ArrowLeft")) return -1;
      if (keys.has("ArrowRight")) return 1;
      return 0;
    },
  };
}
