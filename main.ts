// BTC Tomorrow: Sharpest Price Call Wins
// Writes the entry call to /output/entry.txt (program/v1 harness).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const CALL =
  "BTC fades to $44,500 by 07:00 WIB tomorrow as $1.8 billion of US spot ETF outflows last week — with no net inflow day since — keep draining the bid while the +17% bounce from $40,800 proves to be short-covering, not new spot demand. The call is dead if BTC holds above $48,000.";

// Mechanism: US spot ETF redemptions force authorized participants to sell
// spot BTC, so sustained outflows with no net inflow day keep draining the
// bid. A bounce with no new spot demand behind it is short-covering, not
// accumulation — hence the fade to $44,500, dead only above $48,000.

// Gate: the sealed scorer accepts 1-400 UTF-8 characters, nothing else.
// Fail loudly here instead of shipping an entry the gate would refuse.
const len = [...CALL].length;
if (len < 1 || len > 400) {
  throw new Error(`entry length ${len} is outside the 1-400 character gate`);
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, CALL, "utf8");
console.log(`wrote ${[...CALL].length} chars to ${outPath}`);
