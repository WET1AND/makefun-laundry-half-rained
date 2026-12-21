// Revision after render check: 1024 square, wordless, kept.
// Entry: rain starts the second laundry goes out.
// DS ranked six concepts; Half Rained won on exact-
// second storytelling that reads at thumbnail size.
// Left half of the yard is still golden sunlight with
// a dry white sheet; right half sits under one small
// dark cloud dropping its first fat raindrops.
// The blue shirt already wears splash crowns while
// red socks and yellow towel wait their turn.
// Owner frozen mid-step, basket in one hand, peg in
// the other, mouth open at the betrayal of the sky.
// Completely wordless: no signs, letters or captions.
// Bundled image.jpg is copied to /output/entry.png.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0 || image.length > 1048576) {
  throw new Error("image too large: " + image.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log("wrote", image.length, "bytes to /output/entry.png");
