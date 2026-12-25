// Luggage keeps receipts travellers would rather lose.
const fs = require("fs");
const path = require("path");

const line = "You sat on me in Lisbon. I still have your sock.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "entry.txt"), line + "\n");
console.log(line);
