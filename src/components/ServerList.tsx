import { motion } from "motion/react";
import { Check, Signal, Globe } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { useEffect, useState } from "react";
import { cn } from "@/src/lib/utils";

interface VpnServer {
  id: string;
  country: string;
  city: string;
  code: string;
  load: number;
  ping: number;
  ip: string;
}

export const ServerList = () => {
  const { selectedServer, setSelectedServer, isConnected } = useVpnStore();
  const [servers, setServers] = useState<VpnServer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/servers")
      .then((res) => res.json())
      .then((data) => {
        setServers(data);
        if (!selectedServer && data.length > 0) setSelectedServer(data[0]);
        setLoading(false);
      });
  }, [setSelectedServer, selectedServer]);

  if (loading) return <div className="p-8 text-center text-gray-500 animate-pulse">Scanning Global Nodes...</div>;

  return (
    <div className="glass-panel p-4 mt-6">
      <div className="flex items-center justify-between mb-4 px-2">
        <h3 className="text-sm font-bold flex items-center gap-2">
          <Globe className="w-4 h-4 text-vpn-accent" />
          GLOBAL NETWORK
        </h3>
        <span className="text-[10px] text-gray-400 bg-gray-800 px-2 py-0.5 rounded uppercase">{servers.length} NODES ONLINE</span>
      </div>
      
      <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-800">
        {servers.map((server) => (
          <button
            key={server.id}
            onClick={() => !isConnected && setSelectedServer(server)}
            className={cn(
              "w-full p-4 flex items-center gap-4 transition-all hover:bg-gray-800/50 rounded-xl group relative overflow-hidden",
              selectedServer?.id === server.id ? "bg-gray-800/80 ring-1 ring-vpn-accent/50" : "opacity-70",
              isConnected && selectedServer?.id !== server.id && "cursor-not-allowed opacity-30"
            )}
          >
            {/* Flag / Icon */}
            <div className="w-10 h-10 rounded-lg bg-gray-900 border border-gray-700 flex items-center justify-center text-lg font-bold group-hover:border-vpn-accent/50">
              {server.code === "DE" && "🇩🇪"}
              {server.code === "US" && "🇺🇸"}
              {server.code === "GB" && "🇬🇧"}
              {server.code === "JP" && "🇯🇵"}
              {server.code === "SG" && "🇸🇬"}
              {server.code === "CH" && "🇨🇭"}
            </div>

            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold">{server.country}</span>
                {selectedServer?.id === server.id && (
                  <motion.div layoutId="active-server">
                    <Check className="w-3 h-3 text-vpn-accent" />
                  </motion.div>
                )}
              </div>
              <p className="text-[10px] text-gray-500 font-mono tracking-tight">{server.city} • {server.ip}</p>
            </div>

            <div className="text-right">
              <div className="flex items-center gap-1">
                <Signal className={cn("w-3 h-3", server.ping < 50 ? "text-green-500" : "text-amber-500")} />
                <span className="text-[10px] font-mono font-bold tracking-tighter">{server.ping}ms</span>
              </div>
              <div className="h-1 w-12 bg-gray-800 rounded-full mt-1.5 overflow-hidden">
                 <div className="h-full bg-vpn-accent opacity-50" style={{ width: `${server.load}%` }} />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};
