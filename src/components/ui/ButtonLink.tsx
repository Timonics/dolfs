import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { Link } from "react-router";
import { buttonStyles, type ButtonVariant } from "./button-styles";

interface ButtonLinkProps {
  to: string;
  children: ReactNode;
  variant?: ButtonVariant;
}

export function ButtonLink({ to, children, variant = "hull" }: ButtonLinkProps) {
  return (
    <Link to={to} viewTransition className={buttonStyles(variant)}>
      {children}
      <ArrowRight
        className="size-5 transition-transform duration-300 group-hover:translate-x-1"
        aria-hidden="true"
      />
    </Link>
  );
}
