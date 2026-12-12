import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-medium whitespace-nowrap transition-colors duration-200 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-clay-500 text-mist-50 hover:bg-clay-600 active:bg-clay-600",
        secondary: "bg-forest-800 text-mist-50 hover:bg-forest-700",
        ghost: "text-forest-900 hover:bg-forest-900/5",
        outline:
          "border border-forest-900/20 text-forest-900 hover:border-forest-900/40 hover:bg-forest-900/5",
        /** For use on dark forest backgrounds */
        inverse: "border border-mist-50/40 text-mist-50 hover:border-mist-50/70 hover:bg-mist-50/10",
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-[0.9375rem]",
        lg: "h-13 px-8 text-base",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  },
);

export type ButtonProps = ComponentProps<"button"> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, type = "button", ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  );
}
