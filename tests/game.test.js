import test from "node:test";
import assert from "node:assert/strict";
import { createGame, startGame, moveBasket, updateGame, GAME_HEIGHT } from "../src/core/game.js";

test("catching a star scores points", () => {
  const game = startGame(createGame({ random: () => 0.5 }));
  game.items.push({ x: game.basketX, y: GAME_HEIGHT - 60, speed: 0, kind: "star", radius: 15 });
  updateGame(game, 0.01);
  assert.equal(game.score, 10);
});

test("catching a bomb costs a life", () => {
  const game = startGame(createGame({ random: () => 0.5 }));
  game.items.push({ x: game.basketX, y: GAME_HEIGHT - 60, speed: 0, kind: "bomb", radius: 17 });
  updateGame(game, 0.01);
  assert.equal(game.lives, 2);
});

test("basket stays inside the field", () => {
  const game = createGame();
  moveBasket(game, -999);
  assert.ok(game.basketX >= 42);
  moveBasket(game, 9999);
  assert.ok(game.basketX <= 420 - 42);
});
