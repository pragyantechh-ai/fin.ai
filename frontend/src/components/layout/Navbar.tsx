import { motion } from 'framer-motion';
import { 
  LayoutDashboard, 
  MessageSquare, 
  FileText, 
  BarChart3,
  Bell,
  Settings,
  User
} from 'lucide-react';
import { useState } from 'react';

const tabs = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'chat', label: 'Chat', icon: MessageSquare },
  { id: 'documents', label: 'Documents', icon: FileText },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
];


interface NavbarProps {
  activeTab: string;
  onTabChange: (tabId: string) => void;
}


export default function Navbar({ activeTab, onTabChange }: NavbarProps) {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="h-16 px-6 flex items-center justify-between border-b border-white/5"
      style={{
        background: 'rgba(10, 10, 15, 0.8)',
        backdropFilter: 'blur(20px)',
      }}
    >
      {/* Logo */}
      <motion.div 
        className="flex items-center gap-3"
        whileHover={{ scale: 1.02 }}
      >
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center">
            <span className="text-white font-bold text-lg">F</span>
          </div>
          <motion.div
            className="absolute inset-0 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-500"
            animate={{ opacity: [0.5, 0.8, 0.5] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ filter: 'blur(8px)', zIndex: -1 }}
          />
        </div>
        <span className="text-white font-bold text-lg">FinAI</span>
      </motion.div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-1 p-1 rounded-xl bg-white/5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <motion.button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`
                relative px-4 py-2 rounded-lg flex items-center gap-2
                transition-colors
                ${isActive ? 'text-white' : 'text-zinc-400 hover:text-white'}
              `}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-violet-500/20 rounded-lg"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
              <Icon className="w-4 h-4 relative z-10" />
              <span className="text-sm font-medium relative z-10">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        <NavIconButton icon={Bell} badge={3} />
        <NavIconButton icon={Settings} />
        
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="ml-2 w-9 h-9 rounded-full bg-gradient-to-br from-cyan-400 to-violet-500 flex items-center justify-center"
        >
          <User className="w-4 h-4 text-white" />
        </motion.button>
      </div>
    </motion.nav>
  );
}

function NavIconButton({ icon: Icon, badge }: { icon: any; badge?: number }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="relative w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
    >
      <Icon className="w-4 h-4" />
      {badge && (
        <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[10px] text-white flex items-center justify-center">
          {badge}
        </span>
      )}
    </motion.button>
  );
}