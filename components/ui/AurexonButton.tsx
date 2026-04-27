/**
 * components/ui/AurexonButton.tsx — v7.32.0
 * "Builder.io Fortress" — Brand-safe CTA button primitive.
 *
 * Enforces .btn-primary / .btn-outline Tailwind classes so marketing teams
 * can place CTAs in the Builder.io visual editor without touching code,
 * while the brand's sharp-edge aesthetic is protected by the class contract.
 *
 * Registered in builder-registry.ts. Builder.io editor exposes:
 *   - label (string)
 *   - variant: primary | outline
 *   - size: sm | md | lg
 *   - href (optional — renders <a> when set, <button> otherwise)
 *   - fullWidth (boolean)
 *   - disabled (boolean)
 */
"use client";

import type {
  FC, ReactNode,
  ButtonHTMLAttributes,
  AnchorHTMLAttributes,
} from "react";

export type AurexonButtonVariant = "primary" | "outline";
export type AurexonButtonSize    = "sm" | "md" | "lg";

interface AurexonButtonBaseProps {
  children?:  ReactNode;
  variant?:   AurexonButtonVariant;
  size?:      AurexonButtonSize;
  fullWidth?: boolean;
  className?: string;
}

// Discriminated union: href → <a>, no href → <button>
type AsAnchor = AurexonButtonBaseProps
  & AnchorHTMLAttributes<HTMLAnchorElement>
  & { href: string; as?: "a" };

type AsButton = AurexonButtonBaseProps
  & ButtonHTMLAttributes<HTMLButtonElement>
  & { href?: undefined; as?: "button" };

type AurexonButtonProps = AsAnchor | AsButton;

const SIZE_CLASSES: Record<AurexonButtonSize, string> = {
  sm: "px-3 py-1.5 text-[10px]",
  md: "",                           // use .btn-* defaults
  lg: "px-8 py-4 text-sm",
};

export const AurexonButton: FC<AurexonButtonProps> = ({
  children,
  variant   = "primary",
  size      = "md",
  fullWidth = false,
  className = "",
  href,
  ...rest
}) => {
  const variantClass = variant === "primary" ? "btn-primary" : "btn-outline";
  const sizeClass    = SIZE_CLASSES[size];
  const widthClass   = fullWidth ? "w-full text-center" : "";

  const cls = [variantClass, sizeClass, widthClass, className]
    .filter(Boolean)
    .join(" ");

  if (href !== undefined) {
    return (
      <a href={href} className={cls}
        {...(rest as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={cls}
      {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
};

export default AurexonButton;
