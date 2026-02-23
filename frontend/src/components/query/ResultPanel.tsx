import { motion } from 'framer-motion';
import { FileText, TrendingUp, TrendingDown, ExternalLink, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import AnimatedNumber from '../ui/AnimatedNumber';

interface ResultPanelProps {
  result: {
    answer: string;
    sources: Array<{
      page_range: number[];
      section: string;
      text: string;
    }>;
    metrics?: {
      label: string;
      value: number;
      unit: string;
      change?: number;
    }[];
  };
}

export default function ResultPanel({ result }: ResultPanelProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(result.answer);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Metrics Cards */}
      {result.metrics && result.metrics.length > 0 && (
        <motion.div 
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          {result.metrics.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.3 + i * 0.1, type: 'spring' }}
              whileHover={{ 
                y: -4, 
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              }}
              className="relative p-4 rounded-xl overflow-hidden group cursor-pointer"
              style={{
                background: 'rgba(26, 26, 37, 0.8)',
                backdropFilter: 'blur(10px)',
              }}
            >
              {/* Hover Glow */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                style={{
                  background: metric.change && metric.change > 0
                    ? 'radial-gradient(circle at bottom, rgba(16,185,129,0.1), transparent 70%)'
                    : 'radial-gradient(circle at bottom, rgba(244,63,94,0.1), transparent 70%)',
                }}
              />

              <div className="relative z-10">
                <p className="text-zinc-500 text-xs mb-1">{metric.label}</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white font-mono">
                    <AnimatedNumber value={metric.value} />
                  </span>
                  <span className="text-xs text-zinc-500">{metric.unit}</span>
                </div>
                {metric.change !== undefined && (
                  <div className={`
                    flex items-center gap-1 mt-2 text-xs
                    ${metric.change > 0 ? 'text-emerald-400' : 'text-rose-400'}
                  `}>
                    {metric.change > 0 ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    <span>{Math.abs(metric.change)}% YoY</span>
                  </div>
                )}
              </div>

              {/* Border Gradient */}
              <div className="absolute inset-0 rounded-xl border border-white/5 group-hover:border-white/10 transition-colors" />
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Main Answer Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(26, 26, 37, 0.6)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Success Indicator Bar */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="h-1 bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 origin-left"
        />

        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.6 }}
                className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center"
              >
                <Check className="w-4 h-4 text-emerald-400" />
              </motion.div>
              <span className="text-sm font-medium text-white">Analysis Complete</span>
            </div>

            <motion.button
              onClick={handleCopy}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </motion.button>
          </div>

          {/* Answer Text with Fade-In Animation */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
            className="text-zinc-300 leading-relaxed"
          >
            {result.answer.split('\n').map((paragraph, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="mb-3 last:mb-0"
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </div>

        {/* Border */}
        <div className="absolute inset-0 rounded-2xl border border-white/5 pointer-events-none" />
      </motion.div>

      {/* Sources Panel */}
      {result.sources.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
        >
          <h3 className="text-sm font-medium text-zinc-400 mb-3 flex items-center gap-2">
            <FileText className="w-4 h-4" />
            Sources
          </h3>
          <div className="space-y-2">
            {result.sources.map((source, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 + i * 0.1 }}
                whileHover={{ x: 4 }}
                className="p-3 rounded-xl bg-white/5 border border-white/5 hover:border-cyan-500/20 cursor-pointer transition-all group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-cyan-400 font-mono">
                      Page {source.page_range.join('-')}
                    </span>
                    <span className="text-xs text-zinc-500">{source.section}</span>
                  </div>
                  <ExternalLink className="w-3 h-3 text-zinc-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}