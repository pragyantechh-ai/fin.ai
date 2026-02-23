import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

interface ChartPanelProps {
  title: string;
  data: any[];
  dataKey: string;
  xKey: string;
  color?: string;
}

export default function ChartPanel({
  title,
  data,
  dataKey,
  xKey,
  color = "#00F5FF",
}: ChartPanelProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative rounded-2xl p-6 overflow-hidden"
      style={{
        background: "rgba(26,26,37,0.7)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      {/* Glow */}
      <div
        className="absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 0%, rgba(0,245,255,0.1), transparent 70%)",
        }}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <h3 className="text-white font-semibold text-lg">{title}</h3>
      </div>

      {/* Chart */}
      <div className="h-72 relative z-10">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid stroke="rgba(255,255,255,0.05)" />

            <XAxis
              dataKey={xKey}
              stroke="#888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />

            <YAxis
              stroke="#888"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />

            <Tooltip
              contentStyle={{
                background: "rgba(20,20,30,0.9)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 12,
              }}
            />

            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Border Glow */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        whileHover={{
          boxShadow:
            "0 0 50px rgba(0,245,255,0.12), inset 0 0 0 1px rgba(0,245,255,0.2)",
        }}
      />
    </motion.div>
  );
}