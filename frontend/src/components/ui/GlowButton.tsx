import { motion, HTMLMotionProps } from 'framer-motion';
import { ReactNode } from 'react';

interface GlowButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: ReactNode;
  glowColor?: 'cyan' | 'violet' | 'emerald' | 'rose';
  intensity?: 'low' | 'medium' | 'high';
  fullWidth?: boolean;
}

export default function GlowButton({
  children,
  glowColor = 'cyan',
  intensity = 'medium',
  fullWidth = false,
  className = '',
  disabled,
  ...props
}: GlowButtonProps) {
  const glowColors = {
    cyan: {
      gradient: 'from-cyan-400 to-cyan-600',
      shadow: 'rgba(0,245,255,',
    },
    violet: {
      gradient: 'from-violet-400 to-violet-600',
      shadow: 'rgba(139,92,246,',
    },
    emerald: {
      gradient: 'from-emerald-400 to-emerald-600',
      shadow: 'rgba(16,185,129,',
    },
    rose: {
      gradient: 'from-rose-400 to-rose-600',
      shadow: 'rgba(244,63,94,',
    },
  };

  const intensityValues = {
    low: 0.2,
    medium: 0.4,
    high: 0.6,
  };

  const color = glowColors[glowColor];
  const glowIntensity = intensityValues[intensity];

  return (
    <motion.button
      className={`
        relative px-6 py-3 rounded-xl font-semibold text-white
        bg-gradient-to-r ${color.gradient}
        ${fullWidth ? 'w-full' : ''}
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
      whileHover={!disabled ? {
        scale: 1.03,
        boxShadow: `0 0 40px ${color.shadow}${glowIntensity})`,
      } : undefined}
      whileTap={!disabled ? { scale: 0.97 } : undefined}
      animate={{
        boxShadow: [
          `0 0 20px ${color.shadow}${glowIntensity * 0.5})`,
          `0 0 30px ${color.shadow}${glowIntensity})`,
          `0 0 20px ${color.shadow}${glowIntensity * 0.5})`,
        ],
      }}
      transition={{
        boxShadow: { duration: 2, repeat: Infinity },
        scale: { type: 'spring', stiffness: 400, damping: 17 },
      }}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
}