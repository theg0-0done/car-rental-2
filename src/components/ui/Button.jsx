import { forwardRef } from 'react';
import { cn } from '../../lib/utils';

const Button = forwardRef(({
    className,
    variant = 'primary',
    size = 'md',
    children,
    ...props
}, ref) => {
    const baseStyles = "inline-flex items-center py-3 justify-center rounded-full font-heading tracking-wide uppercase transition-all duration-300 transform active:scale-95";

    const variants = {
        primary: "bg-primary text-white hover:bg-primary-hover hover:scale-105 hover:shadow-[0_4px_20px_rgba(43,82,219,0.4)]",
        secondary: "bg-black/50 text-white border border-primary hover:bg-black/70 hover:border-primary hover:scale-105 hover:shadow-[0_4px_20px_rgba(43,82,219,0.2)]",
        ghost: "text-white hover:text-primary hover:bg-white/5",
    };

    const sizes = {
        sm: "px-6 text-sm",
        md: "px-8 text-base",
        lg: "px-16 text-lg",
    };

    return (
        <button
            ref={ref}
            className={cn(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {children}
        </button>
    );
});

Button.displayName = 'Button';

export { Button };
