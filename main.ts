// Funniest One-Line Excuse for Hitting Snooze
const fs = require("node:fs");
const line = "Please, five more minutes: it's 62 degrees out there, my blanket has taken me hostage, and its only demand is that you stop screaming.";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
