import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { Slot } from "radix-ui"

/**
 * Quantix button (DESIGN.md §6.4): 6px radius, 1px borders, no shadows, crisp press state.
 * Heights are 44px+ by default so touch targets pass WCAG 2.5.8 comfortably.
 */
const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-2 rounded-md border text-sm font-medium whitespace-nowrap select-none transition-[background-color,border-color,color,transform] duration-200 ease-quint active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "glow-on-hover border-brand bg-brand text-white hover:border-[#d10f38] hover:bg-[#d10f38] active:bg-brand-press",
        outline:
          "glow-on-hover border-line-input bg-transparent text-fg hover:border-fg-subtle hover:bg-surface-2",
        /** Page CTAs: the outline button's background with a brand-red border. Solid red is kept for Contact. */
        accent:
          "glow-on-hover border-brand bg-transparent text-fg hover:border-[#d10f38] hover:bg-surface-2",
        secondary: "glow-on-hover border-line bg-surface-2 text-fg hover:bg-surface-3",
        ghost: "glow-on-hover border-transparent text-fg-muted hover:bg-surface-2 hover:text-fg",
        destructive: "glow-on-hover border-transparent bg-destructive/15 text-destructive hover:bg-destructive/25",
        link: "border-transparent px-0 text-fg underline-offset-4 hover:underline",
      },
      size: {
        default: "h-11 px-5",
        xs: "h-7 gap-1 px-2 text-xs",
        sm: "h-9 px-3.5",
        lg: "h-12 px-6 text-[0.9375rem]",
        icon: "size-11",
        "icon-xs": "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-9",
        "icon-lg": "size-12",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
