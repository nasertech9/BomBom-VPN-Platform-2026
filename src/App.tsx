import { useEffect, useCallback } from "react";
import { io, Socket } from "socket.io-client";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, User, Settings, Info, Bell, Menu, Globe, Zap, Cpu } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { ConnectView } from "./components/ConnectView";
import { ConfigView } from "./components/ConfigView";
import { ProfileView } from "./components/ProfileView";
import { ServerList } from "./components/ServerList";
import { MoreMenu } from "./components/MoreMenu";
import { cn } from "./lib/utils";

import { AuthScreens } from "./components/AuthScreens";

let socket: Socket;

export default function App() {
  const { 
    isConnected, 
    setConnected, 
    isConnecting, 
    setConnecting, 
    selectedServer, 
    setTelemetry,
    activeTab,
    setActiveTab,
    setIsMoreMenuOpen,
    isAuthenticated
  } = useVpnStore();

  useEffect(() => {
    if (!isAuthenticated) return;
    
    socket = io();

    socket.on("telemetry", (data) => {
      setTelemetry(data);
    });

    return () => {
      if (socket) socket.disconnect();
    };
  }, [setTelemetry, isAuthenticated]);

  const handleToggle = useCallback(() => {
    if (isConnected) {
      socket.emit("vpn_disconnect");
      setConnected(false);
      setTelemetry(null);
    } else {
      setConnecting(true);
      // Simulate connection delay
      setTimeout(() => {
        socket.emit("vpn_connect", { serverId: selectedServer?.id });
        setConnected(true);
      }, 2000);
    }
  }, [isConnected, selectedServer, setConnected, setConnecting, setTelemetry]);

  const renderContent = () => {
    switch (activeTab) {
      case 'connect':
        return <ConnectView onToggle={handleToggle} />;
      case 'nodes':
        return (
          <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }}>
            <ServerList />
          </motion.div>
        );
      case 'config':
        return <ConfigView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <ConnectView onToggle={handleToggle} />;
    }
  };

  if (!isAuthenticated) {
    return <AuthScreens />;
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-vpn-bg">
      {/* Dynamic Background Grid */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f2937_1px,transparent_1px),linear-gradient(to_bottom,#1f2937_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        <div className="absolute left-1/2 top-48 -translate-x-1/2 w-[800px] h-[800px] bg-vpn-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-lg mx-auto min-h-screen flex flex-col p-6">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-vpn-accent flex items-center justify-center rounded-xl rotate-45 group shadow-[0_0_20px_rgba(0,242,255,0.3)]">
              <ShieldCheck className="w-6 h-6 text-vpn-bg -rotate-45" />
            </div>
            <div>
              <h1 className="font-bold tracking-tighter text-xl leading-none">BOMBOM</h1>
              <span className="text-[10px] text-vpn-accent font-bold tracking-[0.2em]">ULTRA-S 2026</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <button className="w-10 h-10 glass-panel flex items-center justify-center hover:bg-gray-800 transition-colors">
                <Bell className="w-5 h-5 text-gray-400" />
             </button>
             <button 
                onClick={() => setIsMoreMenuOpen(true)}
                className="w-10 h-10 glass-panel flex items-center justify-center hover:bg-gray-800 transition-colors group"
             >
                <div className="flex flex-col gap-1 items-center">
                   <div className="w-1 h-1 bg-gray-500 rounded-full group-hover:bg-vpn-accent" />
                   <div className="w-1 h-1 bg-gray-500 rounded-full group-hover:bg-vpn-accent" />
                   <div className="w-1 h-1 bg-gray-500 rounded-full group-hover:bg-vpn-accent" />
                </div>
             </button>
          </div>
        </header>

        <main className="flex-1 pb-24">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-md glass-panel p-2 flex items-center justify-around z-50">
           <NavButton 
             active={activeTab === 'connect'} 
             onClick={() => setActiveTab('connect')} 
             icon={Zap} 
             label="Connect" 
           />
           <NavButton 
             active={activeTab === 'nodes'} 
             onClick={() => setActiveTab('nodes')} 
             icon={Globe} 
             label="Nodes" 
           />
           <NavButton 
             active={activeTab === 'config'} 
             onClick={() => setActiveTab('config')} 
             icon={Cpu} 
             label="Config" 
           />
           <NavButton 
             active={activeTab === 'profile'} 
             onClick={() => setActiveTab('profile')} 
             icon={User} 
             label="Profile" 
           />
        </nav>

        {/* Quick Info Bar */}
        <footer className="mt-auto py-4 flex items-center justify-between px-2">
           <div className="flex items-center gap-2 text-[10px] text-gray-500 font-mono">
              <div className={cn("w-2 h-2 rounded-full", isConnected ? "bg-green-500 animate-pulse" : "bg-gray-700")} />
              SECURE TUNNEL: {isConnected ? "ENCRYPTED v4.2" : "STANDBY"}
           </div>
           <button className="text-[10px] text-gray-500 font-bold hover:text-gray-400 flex items-center gap-1">
              <Info className="w-3 h-3" />
              DIAGNOSTICS
           </button>
        </footer>
      </div>

      {/* Connection Animation Overlay */}
      <AnimatePresence>
        {isConnecting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-vpn-bg/95 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center"
          >
            <div className="relative mb-8">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-32 h-32 border-4 border-vpn-accent border-t-transparent rounded-full shadow-[0_0_50px_rgba(0,242,255,0.2)]"
              />
              <ShieldCheck className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-vpn-accent" />
            </div>
            <h2 className="text-2xl font-bold tracking-tight mb-2">Establishing Protocol...</h2>
            <p className="text-gray-500 font-mono text-sm">SECURE_HANDSHAKE: [WIRE GUARD_2026]</p>
            
            <div className="mt-12 w-full max-w-xs h-1 bg-gray-900 rounded-full overflow-hidden">
               <motion.div 
                 initial={{ width: 0 }}
                 animate={{ width: "100%" }}
                 transition={{ duration: 2 }}
                 className="h-full bg-vpn-accent shadow-[0_0_15px_rgba(0,242,255,0.8)]"
               />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <MoreMenu />
    </div>
  );
}

function NavButton({ active, onClick, icon: Icon, label }: any) {
  return (
    <button 
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-1 p-2 transition-all relative",
        active ? "text-vpn-accent" : "text-gray-600 hover:text-gray-400"
      )}
    >
      <Icon className={cn("w-6 h-6 transition-transform", active && "scale-110")} />
      <span className="text-[9px] font-bold uppercase tracking-tighter">{label}</span>
      {active && (
        <motion.div 
          layoutId="nav-glow"
          className="absolute -top-1 w-8 h-8 bg-vpn-accent/10 blur-xl rounded-full"
        />
      )}
    </button>
  );
}
