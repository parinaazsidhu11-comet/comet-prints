import { Button as ShadButton } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { type VariantProps, cva } from "class-variance-authority";
import * as React from "react";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-display font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 tracking-tight",
  {
    variants: {
      variant: {
        // CTA — warm gold/accent, strong urgency
        cta: "bg-accent text-accent-foreground hover:bg-accent/90 shadow-elevated hover:shadow-premium rounded-full",
        // Primary — deep navy
        primary:
          "bg-primary text-primary-foreground hover:bg-primary/90 shadow-premium rounded-lg",
        // Secondary — outlined
        secondary:
          "border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground rounded-lg",
        // Ghost
        ghost:
          "text-foreground hover:bg-muted hover:text-foreground rounded-lg",
        // Destructive
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90 rounded-lg",
        // Hero — large, full accent gradient
        hero: "gradient-accent text-accent-foreground shadow-elevated hover:shadow-premium rounded-full text-base",
        // Outline muted
        outline:
          "border border-border text-muted-foreground hover:bg-muted rounded-lg",
      },
      size: {
        sm: "h-8 px-3 text-sm",
        md: "h-10 px-5 text-sm",
        lg: "h-12 px-7 text-base",
        xl: "h-14 px-9 text-lg",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { className, variant, size, loading, disabled, children, ...props },
    ref,
  ) => {
    return (
      <ShadButton
        ref={ref}
        className={cn(buttonVariants({ variant, size }), className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <span
            className="h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin"
            aria-hidden="true"
          />
        )}
        {children}
      </ShadButton>
    );
  },
);
Button.displayName = "Button";
