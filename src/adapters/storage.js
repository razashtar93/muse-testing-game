// Adapter: persistence. Swap localStorage for a server API later
// without touching the game logic.
const KEY = "star-catcher-best-score";

export function loadBestScore(storage = globalThis.localStorage) {
  try {
    return Number(storage?.getItem(KEY)) || 0;
  } catch {
    return 0;
  }
}

export function saveBestScore(score, storage = globalThis.localStorage) {
  const best = Math.max(score, loadBestScore(storage));
  try {
    storage?.setItem(KEY, String(best));
  } catch {
    // Private mode etc. — the game still works without persistence.
  }
  return best;
}
