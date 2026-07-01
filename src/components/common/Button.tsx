import { type ReactNode } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "outline";
  href?: string;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  className?: string;
  "data-testid"?: string;
}

export function Button({ children, variant = "primary", className, href, onClick, type = "button", disabled, ...rest }: ButtonProps) {
  const baseStyles = "relative inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ease-out overflow-hidden group";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-border bg-transparent text-foreground hover:border-primary hover:text-primary"
  };

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      className={cn(
        baseStyles,
        variants[variant],
        disabled && "opacity-50 cursor-not-allowed pointer-events-none",
        className
      )}
      onClick={onClick}
      type={type}
      disabled={disabled}
      {...rest}
    >
      <span className="relative z-10">{children}</span>
      {variant === 'primary' && (
        <span className="absolute inset-0 z-0 bg-white/20 translate-y-[100%] group-hover:translate-y-[0%] transition-transform duration-300 ease-out" />
      )}
    </motion.button>
  );
}
