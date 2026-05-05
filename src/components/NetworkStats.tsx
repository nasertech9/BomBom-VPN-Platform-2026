import { ArrowDown, ArrowUp, Activity, Zap } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { motion } from "motion/react";

export const NetworkStats = () => {
  const { telemetry, isConnected } = useVpnStore();

  const stats = [
    {
      label: "Download",
      value: isConnected ? telemetry?.downSpeed || "0.00" : "0.00",
      unit: "Mbps",
      icon: ArrowDown,
      color: "text-blue-400"
    },
    {
      label: "Upload",
      value: isConnected ? telemetry?.upSpeed || "0.00" : "0.00",
      unit: "Mbps",
      icon: ArrowUp,
      color: "text-purple-400"
    },
    {
      label: "Latency",
      value: isConnected ? telemetry?.ping || "--" : "--",
      unit: "ms",
      icon: Activity,
      color: "text-vpn-accent"
    },
    {
      label: "Jitter",
      value: isConnected ? telemetry?.jitter || "0.0" : "0.0",
      unit: "ms",
      icon: Zap,
      color: "text-amber-400"
    }
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
      {stats.map((stat, idx) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1 }}
          className="glass-panel p-4 flex flex-col items-center justify-center relative overflow-hidden"
        >
          <div className="flex items-center gap-2 mb-2">
            <stat.icon className={`w-4 h-4 ${stat.color}`} />
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{stat.label}</span>
          </div>
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-mono font-bold tracking-tight">{stat.value}</span>
            <span className="text-[10px] text-gray-400 font-medium">{stat.unit}</span>
          </div>
          
          {/* Subtle progress indicator */}
          {isConnected && (
            <motion.div 
               animate={{ opacity: [0.1, 0.3, 0.1] }}
               transition={{ duration: 2, repeat: Infinity }}
               className={`absolute bottom-0 left-0 h-0.5 bg-current ${stat.color}`}
               style={{ width: '100%' }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
};
