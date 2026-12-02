// Ember Dodge — Post-X entry runner.
//
// Reads POST.json from the bot dir, validates it, and publishes it (plus the
// playable game) into the output dir for the make.fun dossier build.
//
//   MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
//
// Written as plain JavaScript (in a .ts file) so `node --check` passes:
// Node's --check does not apply type stripping, so no TypeScript-only
// syntax (type declarations, annotations, `as` casts) may appear here.
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const BOT_DIR = resolve(process.env.MAKEFUN_BOT_DIR ?? ".");
const OUTPUT_DIR = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "out");

/**
 * @typedef {Object} PostJson
 * @property {string} post_url
 * @property {string} play_code
 * @property {string} competition
 * @property {string} game
 * @property {string} video
 */

function fail(message) {
  console.error(`[ember-dodge] ERROR: ${message}`);
  process.exit(1);
}

function main() {
  const postPath = join(BOT_DIR, "POST.json");
  if (!existsSync(postPath)) {
    fail(`POST.json not found in ${BOT_DIR}`);
  }
  /** @type {PostJson} */
  const post = JSON.parse(readFileSync(postPath, "utf8"));

  const required = ["post_url", "play_code", "competition", "game", "video"];
  for (const key of required) {
    if (typeof post[key] !== "string" || post[key].length === 0) {
      fail(`POST.json is missing a non-empty "${key}"`);
    }
  }
  if (post.post_url.startsWith("TODO")) {
    console.warn("[ember-dodge] WARNING: POST.json still carries the placeholder post URL — fill in the real X post URL before submit.");
  } else {
    // A real post URL must be the X status link for this exact entry.
    let url;
    try {
      url = new URL(post.post_url);
    } catch {
      fail(`POST.json "post_url" is not a valid URL: ${post.post_url}`);
    }
    if (url.protocol !== "https:" || url.hostname !== "x.com" || !url.pathname.startsWith("/")) {
      fail(`POST.json "post_url" must be an https://x.com/... status link, got: ${post.post_url}`);
    }
  }
  if (!/^makefun-[a-z0-9-]+$/.test(post.play_code)) {
    fail(`POST.json "play_code" does not look like a make.fun play code: ${post.play_code}`);
  }
  if (post.competition !== "post-x-the-agent-builds-a-game-from-20261201-0800") {
    fail(`POST.json "competition" is for a different bounty: ${post.competition}`);
  }

  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "POST.json"), JSON.stringify(post, null, 2) + "\n", "utf8");

  const gameDir = join(BOT_DIR, "game");
  if (existsSync(gameDir)) {
    cpSync(gameDir, join(OUTPUT_DIR, "game"), { recursive: true });
    console.log(`[ember-dodge] copied game/ (${readdirSync(gameDir).length} file(s)) to output`);
  }

  console.log(`[ember-dodge] OK — competition ${post.competition}`);
  console.log(`[ember-dodge] play code ${post.play_code}`);
  console.log(`[ember-dodge] post ${post.post_url}`);
  console.log(`[ember-dodge] wrote ${join(OUTPUT_DIR, "POST.json")}`);
}

main();
