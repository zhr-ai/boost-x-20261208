// Prints POSTS.json to stdout exactly as stored, byte for byte.
import { readFileSync } from "node:fs";

const data = readFileSync(new URL("./POSTS.json", import.meta.url));
process.stdout.write(data);
