import clsx from 'clsx';
import { Slot } from '@radix-ui/react-slot';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  asChild?: boolean;
  variant?: 'solid' | 'ghost';
};

export default function Button({ className, asChild, variant = 'solid', children, ...rest }: ButtonProps) {
  const Comp: any = asChild ? Slot : 'button';
  const base = 'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-ficus-green/50 disabled:opacity-60 disabled:cursor-not-allowed';
  const styles =
    variant === 'solid'
      ? 'bg-ficus-green text-white hover:bg-[#5b804d]'
      : 'text-ficus-green hover:bg-ficus-green/10 border border-ficus-green/40';

  return (
    <Comp className={clsx(base, styles, className)} {...rest}>
      {children}
    </Comp>
  );
}


