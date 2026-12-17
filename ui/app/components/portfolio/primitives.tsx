import type { ButtonHTMLAttributes, HTMLAttributes, ComponentProps } from "react";
import Link from "next/link";
export { Icon } from "./glyph";

export function Button({ variant = "secondary", size = "md", className = "", type = "button", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost"; size?: "sm" | "md" | "icon" }) {
  return <button type={type} className={`pf-button pf-button-${variant} pf-button-${size} ${className}`} {...props} />;
}

export function Code(props: HTMLAttributes<HTMLElement>) { return <code {...props} className={`pf-inline-code ${props.className || ""}`} />; }
export function Kbd(props: HTMLAttributes<HTMLElement>) { return <kbd {...props} className={`pf-inline-code ${props.className || ""}`} />; }
export function TextLink(props: ComponentProps<typeof Link>) { return <Link {...props} className={`pf-inline-link ${props.className || ""}`} />; }
