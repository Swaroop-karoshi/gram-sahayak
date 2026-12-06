import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-base font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 min-h-[48px] px-5 py-2.5',
  {
    variants: {
      variant: {
        default: 'bg-forest-600 text-white hover:bg-forest-700 shadow-sm',
        saffron: 'bg-saffron-500 text-white hover:bg-saffron-700 shadow-sm',
        secondary: 'bg-forest-50 text-forest-700 hover:bg-forest-100 border border-forest-200',
        outline: 'border-2 border-forest-600 bg-white text-forest-700 hover:bg-forest-50',
        ghost: 'hover:bg-forest-50 text-forest-700',
        destructive: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
      },
      size: {
        default: 'min-h-[48px] px-5 py-2.5',
        sm: 'min-h-[44px] px-3.5 text-sm',
        lg: 'min-h-[54px] px-7 text-lg',
        icon: 'h-12 w-12 p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = 'Button';

export { Button, buttonVariants };
