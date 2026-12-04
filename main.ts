import * as fs from "node:fs";
const line = "I drafted a reply so careful it needed a second paragraph, then my thumb — a traitor with zero literary ambition — hit send on 'k' and went back to sleep.";
fs.writeFileSync("/output/entry.txt", line);
console.log("entry:", line);
