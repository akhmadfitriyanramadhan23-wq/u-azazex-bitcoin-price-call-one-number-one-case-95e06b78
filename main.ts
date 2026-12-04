// Bitcoin Price Call: One Number, One Case
// Entry program: writes one 280-character-max BTC/USD forecast for
// 21:00 WIB (14:00 UTC) on 5 December 2026 to /output/entry.txt.
// The call is built from live CoinGecko data checked at build time
// (Fri 4 Dec 2026 ~10:10 WIB): BTC $52,405, -11.6% in 24h, 24h range
// $50,923-$59,365, -15.0% in 7 days. Target $55,000 is the 50%
// retracement of the $59,365-$50,923 crash range after buyers
// defended the $50k round number; a daily close below $50,000
// voids the call. One number, one case — no hedge, no second price.
import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "BTC $55,000 at 21:00 WIB Dec 5. After a 12% flush in 24 hours to " +
  "$50,923 \u2014 part of a 15% slide in 7 days \u2014 buyers defended " +
  "the $50k round number and the bounce from $52,000 is retracing " +
  "half the $59,365\u2013$50,923 drop. A daily close below $50,000 " +
  "voids the call.";

const MAX_CHARS = 280;
const charCount = [...FORECAST].length;
if (charCount < 1 || charCount > MAX_CHARS) {
  throw new Error(`forecast must be 1-${MAX_CHARS} characters, got ${charCount}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORECAST, "utf8");
console.log(`wrote ${[...FORECAST].length} chars to ${outDir}/entry.txt`);
