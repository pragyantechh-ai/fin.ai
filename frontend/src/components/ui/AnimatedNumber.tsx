import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

interface AnimatedNumberProps {
  value: number;
  duration?: number;
  formatOptions?: Intl.NumberFormatOptions;
}

export default function AnimatedNumber({ 
  value, 
  duration = 1.5,
  formatOptions = { maximumFractionDigits: 0 }
}: AnimatedNumberProps) {
  const spring = useSpring(0, { 
    stiffness: 50, 
    damping: 20,
    duration: duration * 1000 
  });
  
  const display = useTransform(spring, (current) => 
    new Intl.NumberFormat('en-US', formatOptions).format(Math.round(current))
  );

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  return <motion.span>{display}</motion.span>;
}