import { readFileSync, writeFileSync, readdirSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const data = readFileSync(inputDir + "/" + name);

for (let i = 0; i < data.length; i++) {
  const letter = data[i] | 32;
  if (letter >= 97 && letter <= 122) {
    data[i] ^= 32;
  }
}

writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), data);
