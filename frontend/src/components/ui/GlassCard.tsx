import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface GlassButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glowColor?: 'cyan' | 'violet' | 'emerald';
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

export default function GlassButton({
  children,
  variant = 'primary',
  size = 'md',
  glowColor = 'cyan',
  isLoading = false,
  leftIcon,
  rightIcon,
  className = '',
  disabled,
  ...props
}: GlassButtonProps) {
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2.5 text-sm gap-2',
    lg: 'px-7 py-3.5 text-base gap-2.5',
  };

  const glowGradients = {
    cyan: 'from-cyan-500 to-cyan-400',
    violet: 'from-violet-500 to-violet-400',
    emerald: 'from-emerald-500 to-emerald-400',
  };

  const variantStyles = {
    primary: `bg-gradient-to-r ${glowGradients[glowColor]} text-white`,
    secondary: 'bg-white/10 text-white border border-white/10',
    ghost: 'bg-transparent text-zinc-400 hover:text-white',
  };

  return (
    <motion.button
      className={`
        relative rounded-xl font-medium
        flex items-center justify-center overflow-hidden
        transition-colors
        ${sizeStyles[size]}
        ${variantStyles[variant]}
        ${disabled || isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${className}
      `}
      whileHover={!disabled && !isLoading ? { scale: 1.02 } : undefined}
      whileTap={!disabled && !isLoading ? { scale: 0.98 } : undefined}
      disabled={disabled || isLoading}
      {...props}
    >
      {/* Animated Glow Background for Primary */}
      {variant === 'primary' && !disabled && !isLoading && (
        <motion.div
          className={`absolute inset-0 bg-gradient-to-r ${glowGradients[glowColor]}`}
          animate={{
            opacity: [0.5, 0.8, 0.5],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          style={{ filter: 'blur(15px)' }}
        />
      )}

      {/* Ripple Effect on Hover */}
      {variant === 'secondary' && (
        <motion.div
          className="absolute inset-0 bg-white/5"
          initial={{ scale: 0, opacity: 0 }}
          whileHover={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
        />
      )}

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {isLoading ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
          />
        ) : (
          leftIcon
        )}
        {children}
        {!isLoading && rightIcon}
      </span>
    </motion.button>
  );
}