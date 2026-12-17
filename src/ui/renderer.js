// Adapter: drawing. The core game knows nothing about canvas.
import { GAME_WIDTH, GAME_HEIGHT } from "../core/game.js";

export function draw(ctx, game, best) {
  const sky = ctx.createLinearGradient(0, 0, 0, GAME_HEIGHT);
  sky.addColorStop(0, "#101736");
  sky.addColorStop(1, "#2b1b4d");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

  ctx.fillStyle = "rgba(255,255,255,0.7)";
  for (let i = 0; i < 40; i++) {
    const x = (i * 97) % GAME_WIDTH;
    const y = (i * 61) % GAME_HEIGHT;
    ctx.fillRect(x, y, 2, 2);
  }

  for (const item of game.items) {
    ctx.font = `${item.radius * 2}px serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(item.kind === "star" ? "⭐" : "💣", item.x, item.y);
  }

  // Basket
  ctx.font = "64px serif";
  ctx.textAlign = "center";
  ctx.fillText("🧺", game.basketX, GAME_HEIGHT - 40);

  ctx.fillStyle = "#fff";
  ctx.font = "bold 20px system-ui, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText(`ניקוד: ${game.score}`, GAME_WIDTH - 14, 28);
  ctx.textAlign = "left";
  ctx.fillText(`${"❤️".repeat(Math.max(0, game.lives))}`, 14, 28);
  ctx.textAlign = "center";
  ctx.fillText(`${Math.ceil(game.timeLeft)}`, GAME_WIDTH / 2, 28);

  if (game.status !== "playing") {
    ctx.fillStyle = "rgba(8,10,30,0.72)";
    ctx.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    ctx.fillStyle = "#fff";
    ctx.font = "bold 40px system-ui, sans-serif";
    ctx.fillText(game.status === "ready" ? "תפוס את הכוכב" : "המשחק נגמר", GAME_WIDTH / 2, 240);
    ctx.font = "20px system-ui, sans-serif";
    if (game.status === "ready") {
      ctx.fillText("הזז את הסל, תפוס כוכבים, הימנע מפצצות", GAME_WIDTH / 2, 292);
      ctx.fillText("לחץ כדי להתחיל", GAME_WIDTH / 2, 340);
    } else {
      ctx.fillText(`הניקוד שלך: ${game.score}`, GAME_WIDTH / 2, 292);
      ctx.fillText(`השיא: ${best}`, GAME_WIDTH / 2, 328);
      ctx.fillText("לחץ כדי לשחק שוב", GAME_WIDTH / 2, 380);
    }
  }
}
