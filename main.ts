import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
const rawText = readFileSync("POSTS.json", "utf8");
const data = JSON.parse(rawText);
const posts: string[] = Array.isArray(data) ? data : data.posts;
const lines = posts.map((url, index) => `${index + 1}. ${url}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", lines.join("\n") + "\n");
console.log(lines.join("\n"));
