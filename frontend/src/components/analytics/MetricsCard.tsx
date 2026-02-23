import { motion } from "framer-motion";
import { ReactNode } from "react";
import AnimatedNumber from "../ui/AnimatedNumber";

interface MetricsCardProps {
  label: string;
  value: number;
  suffix?: string;
  icon: ReactNode;
  color?: "cyan" | "violet" | "emerald" | "amber";
}

const colorMap = {
  cyan: {
    glow: "rgba(0,245,255,0.15)",
    border: "rgba(0,245,255,0.25)",
    text: "text-cyan-400",
  },
  violet: {
    glow: "rgba(139,92,246,0.15)",
    border: "rgba(139,92,246,0.25)",
    text: "text-violet-400",
  },
  emerald: {
    glow: "rgba(16,185,129,0.15)",
    border: "rgba(16,185,129,0.25)",
    text: "text-emerald-400",
  },
  amber: {
    glow: "rgba(251,191,36,0.15)",
    border: "rgba(251,191,36,0.25)",
    text: "text-amber-400",
  },
};

export default function MetricsCard({
  label,
  value,
  suffix,
  icon,
  color = "cyan",
}: MetricsCardProps) {
  const theme = colorMap[color];

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      className="relative rounded-2xl p-5 overflow-hidden"
      style={{
        background: "rgba(26,26,37,0.7)",
        backdropFilter: "blur(18px)",
        border: `1px solid ${theme.border}`,
      }}
    >
      {/* Glow background */}
      <motion.div
        className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity"
        style={{
          background: `radial-gradient(circle at 50% 0%, ${theme.glow}, transparent 70%)`,
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex items-center justify-between">
        {/* Text */}
        <div>
          <p className="text-xs text-zinc-500 mb-1">{label}</p>

          <div className={`text-2xl font-semibold ${theme.text}`}>
            <AnimatedNumber value={value} />
            {suffix && <span className="ml-1 text-sm">{suffix}</span>}
          </div>
        </div>

        {/* Icon */}
        <div className="p-3 rounded-xl bg-white/5 border border-white/10">
          {icon}
        </div>
      </div>

      {/* Hover border glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        whileHover={{
          boxShadow: `0 0 40px ${theme.glow}, inset 0 0 0 1px ${theme.border}`,
        }}
      />
    </motion.div>
  );
}