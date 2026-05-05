import { motion, AnimatePresence } from "motion/react";
import { User, CreditCard, ChevronRight, LogOut, Award, Shield, Smartphone, HardDrive, Lock } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { useEffect } from "react";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";
import { LoyaltyRewards } from "./LoyaltyRewards";
import { BillingForm } from "./BillingForm";

export const ProfileView = () => {
  const { usage, setUsage, profileSubView, setProfileSubView, setAuthenticated, setUser } = useVpnStore();

  useEffect(() => {
    fetch("/api/usage")
      .then(res => res.json())
      .then(data => setUsage(data));
  }, [setUsage]);

  const handleLogout = () => {
    setAuthenticated(false);
    setUser(null);
  };

  if (profileSubView === 'rewards') return <LoyaltyRewards />;
  if (profileSubView === 'billing') return <BillingForm />;

  const progress = usage ? (usage.monthly / usage.limit) * 100 : 0;
  const chartData = [
    { name: 'Used', value: usage?.monthly || 0 },
    { name: 'Free', value: (usage?.limit || 100) - (usage?.monthly || 0) }
  ];
  const COLORS = ['#00f2ff', '#1f2937'];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="space-y-6"
    >
      {/* ... existing profile content ... */}
      <div className="glass-panel p-6 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2">
           <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]" />
        </div>
        <div className="relative mb-4">
           <div className="w-20 h-20 rounded-full bg-gradient-to-br from-vpn-accent to-blue-600 flex items-center justify-center border-4 border-vpn-bg shadow-xl">
              <User className="w-10 h-10 text-white" />
           </div>
           <motion.div 
             animate={{ rotate: 360 }}
             transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
             className="absolute -inset-1 border border-dashed border-vpn-accent/50 rounded-full"
           />
           <div className="absolute -bottom-1 -right-1 bg-vpn-accent text-vpn-bg text-[8px] font-black px-2 py-0.5 rounded-full">PRO</div>
        </div>
        <h3 className="text-xl font-bold">BomBom Explorer</h3>
        <p className="text-xs text-gray-500 font-mono">ID: BB-2026-9941-X</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-panel p-4 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-[10px] font-black tracking-widest uppercase text-gray-500">Utilization</h4>
            <span className="text-[10px] font-mono text-vpn-accent">{usage?.monthly.toFixed(1)}GB</span>
          </div>
          <div className="h-40 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  innerRadius={50}
                  outerRadius={65}
                  paddingAngle={5}
                  dataKey="value"
                  isAnimationActive={false}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0d1117', border: '1px solid #1f2937', color: '#fff' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <p className="text-center text-[10px] text-gray-500 font-mono italic">Quota resets in 12 days</p>
        </div>

        <div className="space-y-3">
          <div className="glass-panel p-4 flex items-center gap-3">
             <Smartphone className="w-5 h-5 text-vpn-accent" />
             <div>
                <p className="text-xs font-bold uppercase tracking-tighter">Device: Pixel 8 Pro</p>
                <p className="text-[9px] text-gray-500 font-mono">Last Sync: Today 12:44</p>
             </div>
          </div>
          <div className="glass-panel p-4 flex items-center gap-3">
             <Shield className="w-5 h-5 text-green-400" />
             <div>
                <p className="text-xs font-bold uppercase tracking-tighter">Security: High</p>
                <p className="text-[9px] text-gray-500 font-mono">256-bit AES Handshake</p>
             </div>
          </div>
          <div className="glass-panel p-4 flex items-center gap-3">
             <Lock className="w-5 h-5 text-purple-400" />
             <div>
                <p className="text-xs font-bold uppercase tracking-tighter">Bio-Lock: ENABLED</p>
                <p className="text-[9px] text-gray-500 font-mono">App Protection Level 3</p>
             </div>
          </div>
        </div>
      </div>

      <div className="glass-panel p-4">
        <h4 className="text-[10px] font-black tracking-widest uppercase text-gray-500 mb-3">Active Terminal Sessions</h4>
        <div className="space-y-2">
           <DeviceRow name="Work Station (Windows)" status="Online" ip="192.168.1.12" />
           <DeviceRow name="iPhone 15 Pro" status="Standby" ip="192.168.1.45" />
        </div>
      </div>

      <div className="space-y-2 pb-12">
        <button 
          onClick={() => setProfileSubView('rewards')}
          className="w-full glass-panel p-4 flex items-center justify-between group hover:bg-gray-800/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <Award className="w-5 h-5 text-amber-500" />
            <span className="text-sm font-bold">Loyalty Rewards</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-vpn-accent transition-colors" />
        </button>
        <button 
          onClick={() => setProfileSubView('billing')}
          className="w-full glass-panel p-4 flex items-center justify-between group hover:bg-gray-800/50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <CreditCard className="w-5 h-5 text-blue-500" />
            <span className="text-sm font-bold">Billing & Payments</span>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-700 group-hover:text-vpn-accent transition-colors" />
        </button>
        <button 
          onClick={handleLogout}
          className="w-full glass-panel p-4 flex items-center justify-between group hover:bg-red-500/10 transition-colors"
        >
          <div className="flex items-center gap-3">
            <LogOut className="w-5 h-5 text-red-500" />
            <span className="text-sm font-bold text-red-500">Terminate All Sessions</span>
          </div>
        </button>
      </div>
    </motion.div>
  );
};

function DeviceRow({ name, status, ip }: { name: string; status: string; ip: string }) {
  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-gray-900/50 border border-gray-800">
      <div className="flex items-center gap-3">
        <HardDrive className="w-4 h-4 text-gray-400" />
        <div>
          <p className="text-[10px] font-bold uppercase">{name}</p>
          <p className="text-[8px] text-gray-600 font-mono">{ip}</p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <div className={`w-1.5 h-1.5 rounded-full ${status === 'Online' ? 'bg-vpn-accent animate-pulse shadow-[0_0_5px_#00f2ff]' : 'bg-gray-700'}`} />
        <span className="text-[10px] font-bold text-gray-500">{status}</span>
      </div>
    </div>
  );
}
