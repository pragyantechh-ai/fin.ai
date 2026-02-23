import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { Send, Sparkles, Loader2, FileText, TrendingUp, DollarSign } from 'lucide-react';
import AnimatedNumber from '../ui/AnimatedNumber';
import ResultPanel from './ResultPanel';

interface QueryResult {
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
}

export default function QueryTerminal() {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<QueryResult | null>(null);
  const [cursorVisible, setCursorVisible] = useState(true);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Blinking cursor effect
  useEffect(() => {
    const interval = setInterval(() => {
      setCursorVisible(v => !v);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async () => {
    if (!query.trim() || isLoading) return;
    
    setIsLoading(true);
    
    try {
      // Connect to your existing FastAPI endpoint from query_router.py
      const response = await fetch('http://localhost:8000/query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: query }),
      });
      
      const data = await response.json();
      
      setResult({
        answer: data.answer,
        sources: [],
        metrics: extractMetrics(data.answer),
      });
    } catch (error) {
      console.error('Query failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      {/* Terminal Header */}
      <motion.div 
        className="flex items-center gap-3 mb-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <motion.div
          animate={{ 
            boxShadow: [
              '0 0 20px rgba(0,245,255,0.3)',
              '0 0 40px rgba(0,245,255,0.5)',
              '0 0 20px rgba(0,245,255,0.3)',
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center"
        >
          <Sparkles className="w-6 h-6 text-white" />
        </motion.div>
        <div>
          <h2 className="text-xl font-semibold text-white">Financial Query Engine</h2>
          <p className="text-zinc-500 text-sm">Powered by RAG + Hybrid Search</p>
        </div>
      </motion.div>

      {/* Main Terminal Input */}
      <motion.div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(26, 26, 37, 0.6)',
          backdropFilter: 'blur(20px)',
        }}
        whileHover={{ 
          boxShadow: '0 0 60px rgba(0,245,255,0.1)',
        }}
      >
        {/* Gradient Border */}
        <div className="absolute inset-0 rounded-2xl p-[1px] pointer-events-none">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 via-violet-500/20 to-cyan-500/20" />
        </div>

        {/* Terminal Content */}
        <div className="relative p-6">
          {/* Input Area */}
          <div className="flex items-start gap-4">
            <div className="text-cyan-400 font-mono text-lg mt-1">›</div>
            <div className="flex-1 relative">
              <textarea
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSubmit();
                  }
                }}
                placeholder="Ask financial insights from your documents..."
                className="w-full bg-transparent text-white text-lg placeholder-zinc-600 resize-none outline-none min-h-[60px] font-mono"
                rows={2}
              />
              
              {/* Blinking Cursor */}
              {query === '' && (
                <motion.span
                  animate={{ opacity: cursorVisible ? 1 : 0 }}
                  className="absolute left-0 top-1 w-3 h-6 bg-cyan-400"
                />
              )}
            </div>
          </div>

          {/* Action Bar */}
          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
            <div className="flex items-center gap-2 text-xs text-zinc-500">
              <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10">Enter</kbd>
              <span>to submit</span>
              <span className="mx-2">•</span>
              <kbd className="px-2 py-1 rounded bg-white/5 border border-white/10">Shift + Enter</kbd>
              <span>for new line</span>
            </div>

            <motion.button
              onClick={handleSubmit}
              disabled={isLoading || !query.trim()}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`
                relative px-6 py-2.5 rounded-xl font-medium text-sm
                flex items-center gap-2 overflow-hidden
                ${isLoading || !query.trim() 
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white'
                }
              `}
            >
              {/* Button Glow Animation */}
              {!isLoading && query.trim() && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-violet-400"
                  animate={{
                    opacity: [0.5, 0.8, 0.5],
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ filter: 'blur(10px)' }}
                />
              )}
              
              <span className="relative z-10">
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Analyze</span>
                  </>
                )}
              </span>
            </motion.button>
          </div>
        </div>

        {/* Loading State - Data Stream Effect */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 pointer-events-none overflow-hidden"
            >
              {[...Array(20)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                  style={{
                    top: `${Math.random() * 100}%`,
                    left: '-100%',
                    width: '50%',
                  }}
                  animate={{
                    left: ['−100%', '200%'],
                  }}
                  transition={{
                    duration: 1 + Math.random(),
                    repeat: Infinity,
                    delay: Math.random() * 2,
                    ease: 'linear',
                  }}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Results Panel */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="mt-6"
          >
            <ResultPanel result={result} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Suggested Queries */}
      {!result && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <p className="text-zinc-500 text-sm mb-3">Suggested questions:</p>
          <div className="flex flex-wrap gap-2">
            {[
              "What were Apple's net sales in 2023?",
              "Show me the gross margin trends",
              "What is the total current assets?",
              "Compare R&D expenses year over year",
            ].map((suggestion, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setQuery(suggestion)}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-zinc-400 hover:text-white hover:border-cyan-500/30 transition-all"
              >
                {suggestion}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

// Helper function to extract financial metrics from answer
function extractMetrics(answer: string) {
  const metrics: Array<{
    label: string;
    value: number;
    unit: string;
    change?: number;
  }> = [];

  // Patterns to match financial data
  const patterns = [
    // Matches: "Net Sales: $383,285 million" or "Net Sales of $383.285 billion"
    /(\w+[\s\w]*?):\s*\$?([\d,]+\.?\d*)\s*(million|billion|M|B|USD|thousand|M USD|B USD)/gi,
    
    // Matches: "Total revenue was $383,285 million"
    /(\w+[\s\w]*?)\s+(?:was|were|totaled?|amounted? to)\s+\$?([\d,]+\.?\d*)\s*(million|billion|M|B|USD|thousand|M USD|B USD)/gi,
    
    // Matches: "$383,285 million in Net Sales"
    /\$?([\d,]+\.?\d*)\s*(million|billion|M|B|USD|thousand|M USD|B USD)\s+(?:in|for|of)\s+(\w+[\s\w]*)/gi,
  ];

  patterns.forEach(pattern => {
    let match;
    while ((match = pattern.exec(answer)) !== null) {
      let label = '';
      let valueStr = '';
      let unit = '';

      // Different capture groups based on pattern
      if (match[1] && match[2] && match[3]) {
        if (match[3].toLowerCase().includes('million') || match[3].toLowerCase().includes('billion')) {
          // Pattern 1 or 2: label, value, unit
          label = match[1].trim();
          valueStr = match[2];
          unit = match[3];
        } else {
          // Pattern 3: value, unit, label
          valueStr = match[1];
          unit = match[2];
          label = match[3].trim();
        }

        // Clean and parse the value
        const numericValue = parseFloat(valueStr.replace(/,/g, ''));
        
        if (!isNaN(numericValue)) {
          // Normalize unit
          let normalizedUnit = unit.toUpperCase();
          if (normalizedUnit.includes('MILLION') || normalizedUnit === 'M') {
            normalizedUnit = 'M USD';
          } else if (normalizedUnit.includes('BILLION') || normalizedUnit === 'B') {
            normalizedUnit = 'B USD';
          } else if (normalizedUnit.includes('THOUSAND')) {
            normalizedUnit = 'K USD';
          }

          // Clean up label
          const cleanLabel = label
            .replace(/^(the|a|an)\s+/i, '')
            .trim()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
            .join(' ');

          // Avoid duplicates
          if (!metrics.some(m => m.label.toLowerCase() === cleanLabel.toLowerCase())) {
            metrics.push({
              label: cleanLabel,
              value: numericValue,
              unit: normalizedUnit,
            });
          }
        }
      }
    }
  });

  // Try to extract year-over-year changes
  const changePattern = /(increased|decreased|up|down|rose|fell)\s+(?:by\s+)?([\d.]+)%/gi;
  let changeMatch = changePattern.exec(answer);
  
  if (changeMatch && metrics.length > 0) {
    const isIncrease = ['increased', 'up', 'rose'].includes(changeMatch[1].toLowerCase());
    const changeValue = parseFloat(changeMatch[2]);
    
    // Apply to the first metric found
    metrics[0].change = isIncrease ? changeValue : -changeValue;
  }

  return metrics;
}