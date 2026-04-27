/**
 * builder-config.ts — v7.32.0
 *
 * CHANGES v7.32.0:
 *   - Imports builder-registry so registered components are exposed to the
 *     Builder.io visual editor whenever this module is loaded (Task 2).
 *   - console.warn guard retained from v7.32 for placeholder key detection.
 */

// Side-effect import: registers AurexonButton, PriceTicker, DynamicBackground
// with the Builder.io SDK when BuilderContent.tsx loads this module.
export { BUILDER_REGISTERED_COMPONENTS } from "./builder-registry";

// ── API Key ───────────────────────────────────────────────────────────────────
const PLACEHOLDER_KEY = "YOUR_BUILDER_PUBLIC_API_KEY_HERE";

const resolvedKey: string =
  process.env.NEXT_PUBLIC_BUILDER_API_KEY ?? PLACEHOLDER_KEY;

if (resolvedKey === PLACEHOLDER_KEY && process.env.NODE_ENV !== "production") {
  console.warn(
    "[builder-config] NEXT_PUBLIC_BUILDER_API_KEY is not set.\n" +
      "  Builder.io pages will return 404.\n" +
      "  Get your key at: https://builder.io/account/space"
  );
}

// ▼▼▼ PASTE YOUR BUILDER.IO PUBLIC API KEY HERE (or set env var above) ▼▼▼
export const BUILDER_API_KEY: string = resolvedKey;
// ▲▲▲ ─────────────────────────────────────────────────────────────────── ▲▲▲

export const BUILDER_PAGE_MODEL = "page";
