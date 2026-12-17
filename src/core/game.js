// Pure game logic. No DOM, no canvas, no storage — easy to test and reuse.

export const GAME_WIDTH = 420;
export const GAME_HEIGHT = 640;

export function createGame({ random = Math.random } = {}) {
  return {
    status: "ready", // ready | playing | over
    score: 0,
    lives: 3,
    timeLeft: 60,
    basketX: GAME_WIDTH / 2,
    items: [],
    spawnTimer: 0,
    elapsed: 0,
    random,
  };
}

export function startGame(game) {
  game.status = "playing";
  game.score = 0;
  game.lives = 3;
  game.timeLeft = 60;
  game.items = [];
  game.spawnTimer = 0;
  game.elapsed = 0;
  return game;
}

export function moveBasket(game, x) {
  const half = 42;
  game.basketX = Math.max(half, Math.min(GAME_WIDTH - half, x));
  return game;
}

function spawnItem(game) {
  const isBomb = game.random() < 0.18;
  game.items.push({
    x: 24 + game.random() * (GAME_WIDTH - 48),
    y: -24,
    speed: 150 + game.elapsed * 3 + game.random() * 70,
    kind: isBomb ? "bomb" : "star",
    radius: isBomb ? 17 : 15,
  });
}

export function updateGame(game, dt) {
  if (game.status !== "playing") return game;

  game.elapsed += dt;
  game.timeLeft = Math.max(0, game.timeLeft - dt);
  game.spawnTimer -= dt;
  if (game.spawnTimer <= 0) {
    spawnItem(game);
    game.spawnTimer = Math.max(0.38, 0.85 - game.elapsed * 0.008);
  }

  const basketY = GAME_HEIGHT - 54;
  const remaining = [];
  for (const item of game.items) {
    item.y += item.speed * dt;
    const caught =
      item.y + item.radius >= basketY &&
      item.y - item.radius <= basketY + 22 &&
      Math.abs(item.x - game.basketX) <= 46;

    if (caught) {
      if (item.kind === "star") game.score += 10;
      else game.lives -= 1;
      continue;
    }
    if (item.y - item.radius > GAME_HEIGHT) {
      if (item.kind === "star") game.lives -= 1;
      continue;
    }
    remaining.push(item);
  }
  game.items = remaining;

  if (game.lives <= 0 || game.timeLeft <= 0) game.status = "over";
  return game;
}
