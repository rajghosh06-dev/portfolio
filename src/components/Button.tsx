"use client";
import Link from "next/link";
import { ReactNode } from "react";

type ButtonVariant = "gradient" | "ghost" | "primary";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit" | "reset";
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: "app-button--sm",
  md: "app-button--md",
  lg: "app-button--lg",
};

const variantClasses: Record<ButtonVariant, string> = {
  gradient: "app-button--primary",
  ghost: "app-button--ghost",
  primary: "app-button--primary",
};

export default function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  className = "",
  ariaLabel,
  type = "button",
}: ButtonProps) {
  const combinedClasses = `app-button ${sizeClasses[size]} ${variantClasses[variant]} ${className}`.trim();
  const isExternal = href ? /^(https?:|mailto:|tel:)/.test(href) : false;

  if (href) {
    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClasses}
          aria-label={ariaLabel}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={combinedClasses} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }

  return (
    <button
      onClick={onClick}
      type={type}
      className={combinedClasses}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
