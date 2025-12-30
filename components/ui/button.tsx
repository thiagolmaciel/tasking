import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 shrink-0 win95-button",
  {
    variants: {
      variant: {
        default: "bg-[#c0c0c0] text-black hover:bg-[#d4d0c8]",
        destructive:
          "bg-[#c0c0c0] text-black hover:bg-[#d4d0c8]",
        outline:
          "bg-[#c0c0c0] text-black hover:bg-[#d4d0c8]",
        secondary:
          "bg-[#c0c0c0] text-black hover:bg-[#d4d0c8]",
        ghost: "bg-transparent border-none shadow-none hover:bg-[#d4d0c8]",
        link: "bg-transparent border-none shadow-none text-[#000080] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-8 px-4 py-1",
        sm: "h-7 px-3 py-1",
        lg: "h-9 px-8 py-1",
        icon: "h-8 w-8",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
