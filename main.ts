import { mkdir, writeFile } from "node:fs/promises";

// One breath of charge remains, and the phone spends it on spite instead of mercy.
const farewell =
  "At 1%, deleting nothing. The screenshots of your ex stay. You're welcome.";

await mkdir("/output", { recursive: true });
await writeFile("/output/entry.txt", farewell, "utf8");
// harbor light lingers over quiet water at dawn
