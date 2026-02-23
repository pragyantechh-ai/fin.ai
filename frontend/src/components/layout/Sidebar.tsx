import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, Search, FileStack, TrendingUp, History, 
  Star, Settings, HelpCircle, ChevronLeft, ChevronRight,
  Zap
} from 'lucide-react';

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

const menuItems = [
  { icon: Home, label: 'Overview', active: false },
  { icon: Search, label: 'Query Engine', active: true },
  { icon: FileStack, label: 'Documents', active: false },
  { icon: TrendingUp, label: 'Analytics', active: false },
  { icon: History, label: 'History', active: false },
  { icon: Star, label: 'Saved', active: false },
];

const bottomItems = [
  { icon: Settings, label: 'Settings' },
  { icon: HelpCircle, label: 'Help' },
];

export default function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 256 }}
      transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 h-screen border-r border-white/5 flex flex-col z-20"
      style={{
        background: 'rgba(18, 18, 26, 0.9)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Toggle Button */}
      <motion.button
        onClick={onToggle}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-[#1a1a25] border border-white/10 flex items-center justify-center text-zinc-400 hover:text-white z-30"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </motion.button>

      {/* Logo Area */}
      <div className="h-16 flex items-center justify-center border-b border-white/5">
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
        >
          <Zap className="w-6 h-6 text-cyan-400" />
        </motion.div>
      </div>

      {/* Menu Items */}
      <div className="flex-1 py-4 px-3 space-y-1">
        {menuItems.map((item, index) => (
          <SidebarItem 
            key={item.label} 
            item={item} 
            collapsed={collapsed}
            index={index}
          />
        ))}
      </div>

      {/* Bottom Items */}
      <div className="py-4 px-3 border-t border-white/5 space-y-1">
        {bottomItems.map((item, index) => (
          <SidebarItem 
            key={item.label} 
            item={{ ...item, active: false }} 
            collapsed={collapsed}
            index={index}
          />
        ))}
      </div>

      {/* Status Indicator */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="mx-3 mb-4 p-3 rounded-xl bg-gradient-to-r from-cyan-500/10 to-violet-500/10 border border-white/5"
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-zinc-400">System Online</span>
            </div>
            <p className="text-[10px] text-zinc-500 mt-1">Connected to Qdrant</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.aside>
  );
}

function SidebarItem({ item, collapsed, index }: { 
  item: { icon: any; label: string; active: boolean }; 
  collapsed: boolean;
  index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.05)' }}
      whileTap={{ scale: 0.98 }}
      className={`
        w-full flex items-center gap-3 px-3 py-2.5 rounded-xl
        transition-all duration-200 group relative
        ${item.active 
          ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 text-white' 
          : 'text-zinc-400 hover:text-white'
        }
      `}
    >
      {/* Active Indicator */}
      {item.active && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-gradient-to-b from-cyan-400 to-violet-500 rounded-r-full"
        />
      )}
      
      <item.icon className={`
        w-5 h-5 flex-shrink-0 transition-all duration-300
        ${item.active ? 'text-cyan-400' : 'group-hover:text-cyan-400'}
      `} />
      
      <AnimatePresence>
        {!collapsed && (
          <motion.span
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: 'auto' }}
            exit={{ opacity: 0, width: 0 }}
            className="text-sm font-medium whitespace-nowrap overflow-hidden"
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>

      {/* Hover Glow */}
      <motion.div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
          background: 'radial-gradient(circle at left, rgba(0,245,255,0.1), transparent 70%)',
        }}
      />
    </motion.button>
  );
}