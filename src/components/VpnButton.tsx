import { motion, AnimatePresence } from "motion/react";
import { Power, Shield, ShieldCheck } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { cn } from "@/src/lib/utils";

export const VpnButton = ({ onToggle }: { onToggle: () => void }) => {
  const { isConnected, isConnecting } = useVpnStore();

  return (
    <div className="relative flex items-center justify-center py-12">
      {/* Background Ripple Effect */}
      <AnimatePresence>
        {isConnected && (
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1.5, opacity: 0.15 }}
            exit={{ scale: 2, opacity: 0 }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute w-64 h-64 bg-vpn-accent rounded-full blur-3xl"
          />
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        disabled={isConnecting}
        className={cn(
          "relative w-48 h-48 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-700 shadow-2xl",
          isConnected 
            ? "border-vpn-accent bg-vpn-accent/10 shadow-[0_0_50px_rgba(0,242,255,0.3)]" 
            : "border-gray-800 bg-gray-900/50 grayscale hover:grayscale-0"
        )}
      >
        {isConnecting ? (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 border-4 border-vpn-accent border-t-transparent rounded-full"
          />
        ) : (
          <>
            <motion.div
              animate={{
                opacity: isConnected ? 1 : 0.5,
                scale: isConnected ? 1.1 : 1
              }}
            >
              <Power className={cn("w-16 h-16 mb-2", isConnected ? "text-vpn-accent" : "text-gray-500")} />
            </motion.div>
            <span className={cn(
              "text-sm font-bold tracking-widest uppercase",
              isConnected ? "text-vpn-accent" : "text-gray-500"
            )}>
              {isConnected ? "Connected" : "Disconnected"}
            </span>
          </>
        )}
      </motion.button>

      {/* Small Status Badge */}
      <motion.div 
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute -bottom-4 bg-vpn-card border border-vpn-border px-4 py-1.5 rounded-full flex items-center gap-2 text-xs font-medium"
      >
        {isConnected ? (
          <>
            <ShieldCheck className="w-3 h-3 text-green-400" />
            <span className="text-green-400">ENCRYPTION ACTIVE</span>
          </>
        ) : (
          <>
            <Shield className="w-3 h-3 text-gray-500" />
            <span className="text-gray-500">PROTECTION PAUSED</span>
          </>
        )}
      </motion.div>
    </div>
  );
};
