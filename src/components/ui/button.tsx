import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-[18px] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        /* Mesmo vermelho dos títulos, a pedido do cliente. O tom cheio da
           marca (brand) fica no hover, como estado pressionado. */
        brand:
          "btn-shimmer bg-brand-400 text-white shadow-[0_12px_30px_-12px_rgba(232,18,27,0.9)] hover:bg-brand hover:-translate-y-0.5 active:translate-y-0",
        dark: "btn-shimmer bg-ink text-white hover:bg-ink-600 hover:-translate-y-0.5 active:translate-y-0",
        light:
          "btn-shimmer btn-shimmer-dark bg-white text-ink hover:bg-steel-100 hover:-translate-y-0.5 active:translate-y-0",
        outlineLight:
          "btn-shimmer btn-shimmer-dark border border-steel-300 bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-white",
        outlineDark:
          "btn-shimmer btn-shimmer-soft border border-white/25 bg-transparent text-white hover:border-brand hover:bg-brand hover:text-white",
        ghost: "text-ink hover:bg-steel-100",
      },
      /*
       * Padding lateral menor no celular: como o rótulo não quebra linha
       * (whitespace-nowrap), o padding entra na largura mínima do botão e
       * empurra o contêiner para além da tela.
       */
      size: {
        default: "h-12 px-5 sm:px-6",
        sm: "h-10 px-4 text-[13px]",
        lg: "h-14 px-6 text-[15px] sm:px-8 sm:text-base",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
