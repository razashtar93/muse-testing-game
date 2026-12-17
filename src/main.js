// Composition root: wires the pure core to its adapters.
import { createGame, startGame, moveBasket, updateGame } from "./core/game.js";
import { attachInput } from "./adapters/input.js";
import { loadBestScore, saveBestScore } from "./adapters/storage.js";
import { draw } from "./ui/renderer.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const game = createGame();
let best = loadBestScore();
let savedForThisRun = false;

const input = attachInput(canvas, {
  onMove: (x) => moveBasket(game, x),
  onPress: () => {
    if (game.status !== "playing") {
      startGame(game);
      savedForThisRun = false;
    }
  },
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;

  const dir = input.keyboardDirection();
  if (dir !== 0) moveBasket(game, game.basketX + dir * 420 * dt);

  updateGame(game, dt);
  if (game.status === "over" && !savedForThisRun) {
    best = saveBestScore(game.score);
    savedForThisRun = true;
  }
  draw(ctx, game, best);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
