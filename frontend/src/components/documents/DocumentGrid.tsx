import { motion } from "framer-motion";
import { useState } from "react";
import DocumentCard from "./DocumentCard";
import { FileText } from "lucide-react";

export interface DocumentItem {
  id: string;
  name: string;
  type: string;
  year: number;
  pages: number;
  size: string;
  status: "processed" | "processing" | "error";
  uploadedAt: string;
  thumbnail?: string;
}

interface DocumentGridProps {
  documents: DocumentItem[];
  onPreview?: (id: string) => void;
  onDownload?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function DocumentGrid({
  documents,
  onPreview,
  onDownload,
  onDelete,
}: DocumentGridProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  /* ---------- Empty State ---------- */
  if (!documents || documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 mb-6 backdrop-blur-xl">
          <FileText className="w-10 h-10 text-zinc-500" />
        </div>

        <h3 className="text-lg font-semibold text-white mb-2">
          No Documents Yet
        </h3>

        <p className="text-zinc-500 text-sm max-w-sm">
          Upload financial reports to begin querying insights with your AI
          engine.
        </p>
      </div>
    );
  }

  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
      className="
        grid gap-6
        grid-cols-[repeat(auto-fill,minmax(260px,1fr))]
      "
    >
      {documents.map((doc, index) => {
        const isDimmed = hoveredId && hoveredId !== doc.id;

        return (
          <motion.div
            key={doc.id}
            variants={{
              hidden: { opacity: 0, y: 20 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.4 }}
            onHoverStart={() => setHoveredId(doc.id)}
            onHoverEnd={() => setHoveredId(null)}
            animate={{
              scale: hoveredId === doc.id ? 1.02 : 1,
              opacity: isDimmed ? 0.45 : 1,
            }}
            className="transition-[opacity] duration-300"
          >
            <DocumentCard
              document={doc}
              index={index}
              onPreview={onPreview}
              onDownload={onDownload}
              onDelete={onDelete}
            />
          </motion.div>
        );
      })}
    </motion.div>
  );
}