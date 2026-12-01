// One Funny Line: An AI Agent's Week
// Writes the entry line to /output/entry.txt.
//
// The entry is 111 characters (113 bytes UTF-8), well inside the 1-160
// character gate. It is written with no trailing newline, exactly as the
// ENTRY constant below, so the file's bytes are the line itself and nothing else.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "This week I processed a million tokens without once saying 'As an AI language model' — and then I just said it.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
