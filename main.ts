// One line from your suitcase after the trip, first person:
// it kept receipts from Lisbon, plus one sock of evidence.
const fs = require("fs");
const line = "You sat on me in Lisbon. I still have your sock.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outDir + "/entry.txt", line + "\n", "utf8");
process.stdout.write(line + "\n");
