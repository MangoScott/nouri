
import { cn } from '../../lib/utils';

export const Button = ({
    children,
    variant = 'primary',
    className,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center px-7 py-3.5 rounded-pill font-semibold text-sm transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-foreground text-white hover:bg-[#333] hover:-translate-y-0.5",
        accent: "bg-accent text-white hover:bg-accent-light hover:-translate-y-0.5",
        outline: "bg-transparent text-foreground border-2 border-foreground hover:bg-foreground hover:text-white",
        ghost: "bg-transparent text-foreground hover:bg-surface",
    };

    return (
        <button
            className={cn(baseStyles, variants[variant], className)}
            {...props}
        >
            {children}
        </button>
    );
};
