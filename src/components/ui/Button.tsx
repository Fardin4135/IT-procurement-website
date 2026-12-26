import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  children: ReactNode;
  variant?: "primary" | "secondary" | "light";
  arrow?: boolean;
};
export function Button({ children, variant = "primary", arrow = false, className = "", ...props }: Props) {
  return (
    <button className={`button button-${variant} ${className}`} {...props}>
      <span>{children}</span>{arrow && <ArrowUpRight size={17} aria-hidden="true" />}
    </button>
  );
}
