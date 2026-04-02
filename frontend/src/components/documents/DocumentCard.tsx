import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  FileText, 
  Calendar, 
  FileStack, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  Eye,
  Download,
  Trash2,
  MoreVertical
} from 'lucide-react';

interface DocumentCardProps {
  document: {
    id: string;
    name: string;
    type: string;
    year: number;
    pages: number;
    size: string;
    status: 'processed' | 'processing' | 'error';
    uploadedAt: string;
    thumbnail?: string;
  };
  onPreview?: (id: string) => void;
  onDownload?: (id: string) => void;
  onDelete?: (id: string) => void;
  index?: number;
}

export default function DocumentCard({ 
  document, 
  onPreview, 
  onDownload, 
  onDelete,
  index = 0 
}: DocumentCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const statusConfig = {
    processed: {
      icon: CheckCircle2,
      color: 'text-emerald-400',
      bgColor: 'bg-emerald-400/10',
      label: 'Processed',
    },
    processing: {
      icon: Clock,
      color: 'text-amber-400',
      bgColor: 'bg-amber-400/10',
      label: 'Processing',
    },
    error: {
      icon: AlertCircle,
      color: 'text-rose-400',
      bgColor: 'bg-rose-400/10',
      label: 'Error',
    },
  };

  const status = statusConfig[document.status];
  const StatusIcon = status.icon;

  const fileTypeIcons: Record<string, string> = {
    pdf: '📄',
    xlsx: '📊',
    docx: '📝',
    csv: '📈',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        delay: index * 0.1, 
        type: 'spring', 
        stiffness: 300, 
        damping: 25 
      }}
      whileHover={{ 
        y: -8,
        scale: 1.02,
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => {
        setIsHovered(false);
        setShowMenu(false);
      }}
      className="relative group cursor-pointer"
    >
      {/* Main Card */}
      <div
        className="relative rounded-2xl overflow-hidden"
        style={{
          background: 'rgba(26, 26, 37, 0.7)',
          backdropFilter: 'blur(20px)',
        }}
      >
        {/* Animated Glow Effect on Hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: 'radial-gradient(circle at 50% 0%, rgba(0,245,255,0.1), transparent 70%)',
          }}
        />

        {/* Top Section - File Icon / Thumbnail */}
        <div className="relative h-32 bg-gradient-to-br from-white/5 to-transparent flex items-center justify-center overflow-hidden">
          {/* Background Pattern */}
          <div 
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)
              `,
              backgroundSize: '20px 20px',
            }}
          />

          {/* File Type Icon */}
          <motion.div
            animate={isHovered ? { scale: 1.1, rotate: [0, -5, 5, 0] } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 400 }}
            className="relative z-10"
          >
            <span className="text-5xl">
              {fileTypeIcons[document.type] || '📄'}
            </span>
          </motion.div>

          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`
              absolute top-3 right-3 px-2 py-1 rounded-lg
              flex items-center gap-1.5 text-xs font-medium
              ${status.bgColor} ${status.color}
            `}
          >
            {document.status === 'processing' ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              >
                <StatusIcon className="w-3 h-3" />
              </motion.div>
            ) : (
              <StatusIcon className="w-3 h-3" />
            )}
            <span>{status.label}</span>
          </motion.div>

          {/* Quick Actions Menu */}
          <div className="absolute top-3 left-3">
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(!showMenu);
              }}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-zinc-400 hover:text-white transition-colors"
            >
              <MoreVertical className="w-4 h-4" />
            </motion.button>

            {/* Dropdown Menu */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -10 }}
              animate={{ 
                opacity: showMenu ? 1 : 0, 
                scale: showMenu ? 1 : 0.95,
                y: showMenu ? 0 : -10,
              }}
              className={`
                absolute top-full left-0 mt-2 py-2 w-40 rounded-xl
                bg-zinc-900/95 border border-white/10 shadow-xl
                ${showMenu ? 'pointer-events-auto' : 'pointer-events-none'}
              `}
              style={{ backdropFilter: 'blur(20px)' }}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onPreview?.(document.id);
                }}
                className="w-full px-4 py-2 flex items-center gap-2 text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <Eye className="w-4 h-4" />
                Preview
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDownload?.(document.id);
                }}
                className="w-full px-4 py-2 flex items-center gap-2 text-sm text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                <Download className="w-4 h-4" />
                Download
              </button>
              <div className="my-1 border-t border-white/5" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete?.(document.id);
                }}
                className="w-full px-4 py-2 flex items-center gap-2 text-sm text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                Delete
              </button>
            </motion.div>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-4">
          {/* File Name */}
          <h3 className="font-semibold text-white truncate mb-2 group-hover:text-cyan-400 transition-colors">
            {document.name}
          </h3>

          {/* Metadata - Always Visible */}
          <div className="flex items-center gap-3 text-xs text-zinc-500 mb-3">
            <span className="uppercase font-mono bg-white/5 px-2 py-0.5 rounded">
              {document.type}
            </span>
            <span>{document.size}</span>
          </div>

          {/* Expandable Metadata on Hover */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ 
              height: isHovered ? 'auto' : 0, 
              opacity: isHovered ? 1 : 0 
            }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-3 border-t border-white/5 space-y-2">
              {/* Year */}
              <div className="flex items-center gap-2 text-xs">
                <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                <span className="text-zinc-400">Year:</span>
                <span className="text-white font-mono">{document.year}</span>
              </div>

              {/* Pages */}
              <div className="flex items-center gap-2 text-xs">
                <FileStack className="w-3.5 h-3.5 text-violet-400" />
                <span className="text-zinc-400">Pages:</span>
                <span className="text-white font-mono">{document.pages}</span>
              </div>

              {/* Upload Date */}
              <div className="flex items-center gap-2 text-xs">
                <Clock className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-zinc-400">Uploaded:</span>
                <span className="text-white">{document.uploadedAt}</span>
              </div>
            </div>
          </motion.div>

          {/* Preview Button - Shows on Hover */}
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ 
              opacity: isHovered ? 1 : 0, 
              y: isHovered ? 0 : 10 
            }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onPreview?.(document.id)}
            className="w-full mt-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 text-cyan-400 text-sm font-medium hover:border-cyan-400/50 transition-colors flex items-center justify-center gap-2"
          >
            <Eye className="w-4 h-4" />
            View Document
          </motion.button>
        </div>

        {/* Border Gradient */}
        <motion.div 
          className="absolute inset-0 rounded-2xl pointer-events-none"
          animate={{
            boxShadow: isHovered 
              ? '0 0 40px rgba(0,245,255,0.15), inset 0 0 0 1px rgba(0,245,255,0.2)'
              : 'inset 0 0 0 1px rgba(255,255,255,0.05)',
          }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Dynamic Shadow */}
      <motion.div
        className="absolute inset-0 -z-10 rounded-2xl"
        animate={{
          boxShadow: isHovered
            ? '0 25px 50px -12px rgba(0,0,0,0.5), 0 0 60px rgba(0,245,255,0.1)'
            : '0 10px 30px -10px rgba(0,0,0,0.3)',
        }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}