/**
 * builder-registry.ts — v7.32.0
 * "Builder.io Fortress" — Custom Component Registry
 *
 * Registers Aurexon-branded components with the Builder.io visual editor.
 * Marketing teams can insert approved blocks; rogue generic blocks are
 * prevented by the CSS fortress rules in globals.css.
 *
 * Registered:
 *   1. AurexonButton      — brand-safe CTA (primary | outline)
 *   2. PriceTicker        — live commodity price ticker (read-only)
 *   3. DynamicBackground  — full-bleed image/video section wrapper
 */

import AurexonButton      from "@/components/ui/AurexonButton";
import PriceTicker        from "@/components/PriceTicker";
import DynamicBackground  from "@/components/DynamicBackground";

// ── 1. AurexonButton ─────────────────────────────────────────────────────────
const aurexonButtonRegistration = {
  component: AurexonButton,
  name: "AurexonButton",
  friendlyName: "Aurexon Button (Brand-Safe)",
  description:
    "The canonical Aurexon CTA button. Enforces .btn-primary / .btn-outline " +
    "Tailwind classes and sharp-edge design language.",
  canHaveChildren: false,
  defaultStyles: { display: "inline-block" },
  inputs: [
    {
      name: "children",
      friendlyName: "Label",
      type: "string",
      defaultValue: "Request Intermediation Support",
      required: true,
      helperText: "Button text. Max ~40 characters.",
    },
    {
      name: "variant",
      friendlyName: "Variant",
      type: "string",
      enum: [
        { label: "▶  Primary (Gold Fill)",   value: "primary" },
        { label: "◻  Outline (Gold Border)", value: "outline" },
      ],
      defaultValue: "primary",
    },
    {
      name: "size",
      friendlyName: "Size",
      type: "string",
      enum: [
        { label: "Small — table / inline",  value: "sm" },
        { label: "Medium — default",        value: "md" },
        { label: "Large — hero CTA",        value: "lg" },
      ],
      defaultValue: "md",
    },
    {
      name: "href",
      friendlyName: "Link URL (optional)",
      type: "string",
      helperText: "Locale-prefixed path, e.g. /en/intermediation.",
    },
    {
      name: "fullWidth",
      friendlyName: "Full Width",
      type: "boolean",
      defaultValue: false,
    },
  ],
};

// ── 2. PriceTicker ────────────────────────────────────────────────────────────
const priceTickerRegistration = {
  component: PriceTicker,
  name: "PriceTicker",
  friendlyName: "Live Price Ticker",
  description:
    "Scrolling live commodity prices from Twelve Data + MetalpriceAPI. " +
    "Read-only — polls /api/market every 60 s automatically.",
  canHaveChildren: false,
  defaultStyles: { display: "block", width: "100%", height: "32px" },
  inputs: [],
};

// ── 3. DynamicBackground ──────────────────────────────────────────────────────
const dynamicBackgroundRegistration = {
  component: DynamicBackground,
  name: "DynamicBackground",
  friendlyName: "Dynamic Background (Image / Video)",
  description:
    "Full-bleed image or video section wrapper. Drop any Builder blocks " +
    "inside — they render on top of the background.",
  canHaveChildren: true,
  defaultStyles: { position: "relative", minHeight: "400px", display: "block" },
  inputs: [
    {
      name: "backgroundType",
      friendlyName: "Background Type",
      type: "string",
      enum: [
        { label: "Image", value: "image" },
        { label: "Video", value: "video" },
      ],
      defaultValue: "image",
      required: true,
    },
    {
      name: "imageUrl",
      friendlyName: "Background Image",
      type: "file",
      allowedFileTypes: ["jpeg", "jpg", "png", "webp", "avif"],
      showIf: "options.get(\'backgroundType\') === \'image\'",
      helperText: "Recommended: ≥ 1920 × 1080 px.",
    },
    {
      name: "videoUrl",
      friendlyName: "Background Video",
      type: "file",
      allowedFileTypes: ["mp4", "webm"],
      showIf: "options.get(\'backgroundType\') === \'video\'",
      helperText: "H.264 MP4, max 10 MB.",
    },
    {
      name: "overlayClass",
      friendlyName: "Colour Overlay (Tailwind)",
      type: "string",
      defaultValue: "",
      helperText: 'e.g. "bg-black/40"',
    },
  ],
};

export const BUILDER_REGISTERED_COMPONENTS = [
  aurexonButtonRegistration,
  priceTickerRegistration,
  dynamicBackgroundRegistration,
];
