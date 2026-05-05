import { motion, AnimatePresence } from "motion/react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { VpnButton } from "./VpnButton";
import { NetworkStats } from "./NetworkStats";
import { TelemetryGraph } from "./TelemetryGraph";
import { ServerList } from "./ServerList";

export const ConnectView = ({ onToggle }: { onToggle: () => void }) => {
  const { selectedServer } = useVpnStore();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-6"
    >
      {/* Active Connection Info */}
      <AnimatePresence mode="wait">
        {selectedServer && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-[10px] font-bold text-gray-500 tracking-[0.3em] uppercase mb-1">Current Endpoint</p>
            <div className="flex items-center justify-center gap-2">
              <span className="text-xl">
                {selectedServer.code === "DE" && "🇩🇪"}
                {selectedServer.code === "US" && "🇺🇸"}
                {selectedServer.code === "GB" && "🇬🇧"}
                {selectedServer.code === "JP" && "🇯🇵"}
                {selectedServer.code === "SG" && "🇸🇬"}
                {selectedServer.code === "CH" && "🇨🇭"}
              </span>
              <span className="text-xl font-bold">{selectedServer.country} • {selectedServer.city}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <VpnButton onToggle={onToggle} />

      <div className="space-y-6">
        <NetworkStats />
        <TelemetryGraph />
        <ServerList />
      </div>
    </motion.div>
  );
};
