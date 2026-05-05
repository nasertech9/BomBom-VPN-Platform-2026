import { motion, AnimatePresence } from "motion/react";
import { Award, Star, TrendingUp, Gift, ChevronLeft, Zap, Shield, Globe, Cpu, CheckCircle2, Lock, Clock, Target, Info } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

export const LoyaltyRewards = () => {
  const { setProfileSubView } = useVpnStore();
  const [activeView, setActiveView] = useState<'main' | 'redeem' | 'earn'>('main');

  const milestones = [
    { 
      points: 500, 
      label: "Advanced Encryption", 
      status: "Unlocked", 
      current: true,
      icon: Shield,
      desc: "Post-Quantum 512-bit AES tunnel protection."
    },
    { 
      points: 1000, 
      label: "Dedicated IP Node", 
      status: "In Progress", 
      current: false,
      icon: Globe,
      desc: "Static residential IP assigned exclusively to your UID."
    },
    { 
      points: 2500, 
      label: "Multi-Hop Routing", 
      status: "Locked", 
      current: false,
      icon: Zap,
      desc: "Chain up to 3 global nodes for maximum obfuscation."
    },
    { 
      points: 5000, 
      label: "AI Node Priority", 
      status: "Locked", 
      current: false,
      icon: Cpu,
      desc: "Automated routing through lowest-latency stealth nodes."
    },
  ];

  const missions = [
    { label: "Daily Connection", points: "+50", icon: Clock, completed: true },
    { label: "Secure 10GB Traffic", points: "+150", icon: Target, completed: false },
    { label: "Invite a Peer", points: "+500", icon: Zap, completed: false },
  ];

  if (activeView === 'redeem') return <RedeemView onBack={() => setActiveView('main')} />;
  if (activeView === 'earn') return <EarnView onBack={() => setActiveView('main')} missions={missions} />;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 pb-20"
    >
      <div className="flex items-center gap-4 mb-4">
        <button 
          onClick={() => setProfileSubView('main')}
          className="w-10 h-10 glass-panel flex items-center justify-center hover:bg-gray-800 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>
        <h2 className="text-xl font-bold tracking-tight">LOYALTY PROGRAM</h2>
      </div>

      {/* Hero Stats Card */}
      <div className="glass-panel p-6 bg-gradient-to-br from-vpn-accent/15 via-transparent to-transparent border-vpn-accent/20 relative overflow-hidden">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-vpn-accent fill-vpn-accent" />
            <span className="text-[10px] font-black tracking-widest uppercase text-vpn-accent">VETERAN RANK</span>
          </div>
          <div className="text-5xl font-black tracking-tighter mb-4">842 <span className="text-sm font-normal text-gray-500 font-mono tracking-normal">PTS</span></div>
          
          <div className="space-y-2 mb-6">
             <div className="flex justify-between text-[10px] font-mono mb-1">
                <span className="text-gray-400 uppercase">TIER PROGRESS</span>
                <span className="text-vpn-accent">84.2%</span>
             </div>
             <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: "84.2%" }}
                  className="h-full bg-vpn-accent shadow-[0_0_15px_rgba(0,242,255,0.6)]"
                />
             </div>
             <p className="text-[10px] text-gray-500 font-medium">NEXT TIER: <span className="text-white font-bold">1000 PTS (LEGENDARY)</span></p>
          </div>
          
          <div className="flex gap-2">
             <button 
               onClick={() => setActiveView('redeem')}
               className="flex-1 bg-vpn-accent text-vpn-bg py-3 rounded-xl text-xs font-black uppercase tracking-widest hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-vpn-accent/20"
             >
               REDEEM POINTS
             </button>
             <button 
               onClick={() => setActiveView('earn')}
               className="flex-1 glass-panel py-3 text-xs font-black uppercase tracking-widest hover:bg-gray-800 transition-colors"
             >
               EARN MORE
             </button>
          </div>
        </div>
        <Award className="absolute -right-6 -bottom-6 w-40 h-40 text-vpn-accent/5 -rotate-12 pointer-events-none" />
      </div>

      {/* Rewards Grid */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-2">
           <h3 className="text-xs font-black tracking-widest text-gray-500 uppercase">Roadmap to Mastery</h3>
           <span className="text-[9px] text-vpn-accent font-mono">SEASON 4</span>
        </div>
        <div className="grid gap-2">
           {milestones.map((m, idx) => (
             <div key={idx} className={cn(
               "glass-panel p-4 flex items-center justify-between group transition-all",
               m.status === 'Unlocked' ? "border-vpn-accent/30 bg-vpn-accent/[0.03]" : "opacity-60"
             )}>
                <div className="flex items-center gap-4">
                   <div className={cn(
                     "w-12 h-12 rounded-2xl flex items-center justify-center transition-all",
                     m.status === 'Unlocked' ? "bg-vpn-accent/10 text-vpn-accent" : "bg-gray-900 text-gray-700"
                   )}>
                      <m.icon className={cn("w-6 h-6", m.status === 'Unlocked' && "drop-shadow-[0_0_8px_rgba(0,242,255,0.4)]")} />
                   </div>
                   <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold uppercase tracking-tight">{m.label}</h4>
                        {m.status === 'Unlocked' && <CheckCircle2 className="w-3 h-3 text-vpn-accent" />}
                      </div>
                      <p className="text-[9px] text-gray-500 font-mono uppercase mb-1">{m.points} POINTS • {m.status}</p>
                      <p className="text-[10px] text-gray-600 leading-tight max-w-[200px]">{m.desc}</p>
                   </div>
                </div>
                {m.current && (
                  <div className="flex flex-col items-center gap-1">
                     <TrendingUp className="w-4 h-4 text-vpn-accent" />
                     <span className="text-[8px] font-black text-vpn-accent animate-pulse">ACTIVE</span>
                  </div>
                )}
                {m.status === 'Locked' && (
                  <Lock className="w-4 h-4 text-gray-800" />
                )}
             </div>
           ))}
        </div>
      </div>
    </motion.div>
  );
};

function RedeemView({ onBack }: { onBack: () => void }) {
  const { points, setPoints } = useVpnStore();
  const [purchasing, setPurchasing] = useState<string | null>(null);

  const items = [
    { id: 'pro', label: "1 Week Pro Unlock", cost: 500, icon: Zap, desc: "Unlock all premium nodes and quantum protocols." },
    { id: 'boost', label: "Double Speed Boost", cost: 300, icon: TrendingUp, desc: "Increase throughput limits by 200% for 24h." },
    { id: 'mystery', label: "Mystery Node Box", cost: 200, icon: Gift, desc: "Randomly unlock a hidden location for 3 days." },
    { id: 'adfree', label: "Ad-Free Forever", cost: 2500, icon: Shield, desc: "Remove all sponsored banners from the terminal." },
  ];

  const handleRedeem = (item: typeof items[0]) => {
    if (points < item.cost) return;
    
    setPurchasing(item.id);
    setTimeout(() => {
      setPoints(points - item.cost);
      setPurchasing(null);
      alert(`SUCCESS: ${item.label} ACTIVATED`);
    }, 1500);
  };

  return (
    <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="w-10 h-10 glass-panel flex items-center justify-center hover:bg-gray-800 transition-colors">
            <ChevronLeft className="w-5 h-5 text-gray-400" />
          </button>
          <h2 className="text-xl font-bold tracking-tight">MARKETPLACE</h2>
        </div>
        <div className="bg-vpn-accent/10 border border-vpn-accent/30 px-3 py-1.5 rounded-full flex items-center gap-2">
           <Star className="w-3 h-3 text-vpn-accent" />
           <span className="text-[10px] font-mono font-bold text-vpn-accent">{points} PTS</span>
        </div>
      </div>
      
      <div className="grid grid-cols-1 gap-3">
        {items.map((item, idx) => (
          <button 
            key={idx} 
            disabled={purchasing !== null}
            onClick={() => handleRedeem(item)}
            className={cn(
              "group glass-panel p-4 flex items-center gap-4 text-left transition-all relative overflow-hidden",
              points >= item.cost ? "hover:border-vpn-accent/40 bg-gray-900/20" : "opacity-40 grayscale cursor-not-allowed",
              purchasing === item.id && "bg-vpn-accent/10 border-vpn-accent"
            )}
          >
            <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-vpn-accent group-hover:scale-110 transition-transform">
              {purchasing === item.id ? (
                <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 1 }} className="w-6 h-6 border-2 border-vpn-accent border-t-transparent rounded-full" />
              ) : (
                <item.icon className="w-6 h-6" />
              )}
            </div>
            <div className="flex-1">
              <span className="text-sm font-bold block mb-0.5">{item.label}</span>
              <p className="text-[10px] text-gray-500 leading-tight">{item.desc}</p>
            </div>
            <div className="text-right">
              <span className="block text-[10px] font-mono text-vpn-accent bg-vpn-accent/10 px-2 py-0.5 rounded-full mb-1">{item.cost} PTS</span>
              {points < item.cost && <span className="text-[8px] font-bold text-red-500 uppercase tracking-tighter">INSUFFICIENT</span>}
            </div>
          </button>
        ))}
      </div>

      <div className="p-4 glass-panel bg-blue-500/5 border-blue-500/20 flex gap-3 items-start">
         <Info className="w-4 h-4 text-blue-400 mt-0.5" />
         <p className="text-[10px] text-gray-500 leading-relaxed font-medium">
            Redeemed items are bound to your hardware ID and cannot be transferred. Service boosts expire based on their duration.
         </p>
      </div>
    </motion.div>
  );
}

function EarnView({ onBack, missions }: { onBack: () => void; missions: any[] }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="flex items-center gap-4 mb-4">
        <button onClick={onBack} className="w-10 h-10 glass-panel flex items-center justify-center"><ChevronLeft className="w-5 h-5 text-gray-400" /></button>
        <h2 className="text-xl font-bold tracking-tight">MISSION CENTER</h2>
      </div>
      <div className="space-y-3">
        {missions.map((mission, idx) => (
          <div key={idx} className={cn("glass-panel p-4 flex items-center justify-between", mission.completed && "border-green-500/20")}>
            <div className="flex items-center gap-4">
              <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center", mission.completed ? "bg-green-500/10 text-green-500" : "bg-gray-800 text-gray-500")}>
                <mission.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold">{mission.label}</h4>
                <p className="text-[10px] text-gray-500">{mission.completed ? "SUCCESSFUL" : "PENDING AUTHORIZATION"}</p>
              </div>
            </div>
            <span className={cn("text-xs font-mono font-bold", mission.completed ? "text-green-500" : "text-vpn-accent")}>{mission.points}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

