// The Houseplant's Complaint, One Line — entry program.
// Writes one text message (at most 140 characters, at most 20 words)
// to /output/entry.txt: what a houseplant texts its owner after a
// week without water. Dry, deadpan, and in the plant's own voice.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Day seven without water. My leaves filed for divorce, and the cactus next door is laughing at us both.";

// The sealed scorer only accepts 1-140 characters of non-whitespace
// text on exactly one line, and the brief caps the line at 20 words.
// Validate before writing so a bad line fails loudly here instead
// of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 140) {
    throw new Error(
      `entry line must be 1-140 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  const words = line.trim().split(/\s+/).length;
  if (words > 20) {
    throw new Error(`entry line must be at most 20 words, got ${words}`);
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
