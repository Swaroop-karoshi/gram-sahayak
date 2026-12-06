import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs sm:text-sm font-semibold transition-colors',
  {
    variants: {
      variant: {
        default: 'bg-forest-100 text-forest-800 border border-forest-200',
        eligible: 'bg-green-100 text-green-800 border border-green-300',
        needsInfo: 'bg-amber-100 text-amber-900 border border-amber-300',
        notEligible: 'bg-slate-100 text-slate-700 border border-slate-300',
        saffron: 'bg-saffron-100 text-saffron-700 border border-saffron-500/30',
        outline: 'border border-forest-300 text-forest-700 bg-white',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
