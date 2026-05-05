import { motion, AnimatePresence } from "motion/react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { useState } from "react";
import { ShieldCheck, Mail, Lock, User, Github, Chrome, ChevronRight, Zap } from "lucide-react";

export const AuthScreens = () => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [loading, setLoading] = useState(false);
  const { setAuthenticated, setUser } = useVpnStore();

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate auth delay
    setTimeout(() => {
      setAuthenticated(true);
      setUser({ name: "BomBom User", tier: "Premium", email: "user@bombom.vpn" });
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-vpn-bg relative overflow-hidden flex flex-col items-center justify-center p-6">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none opacity-20">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-vpn-accent/10 rounded-full blur-[100px] animate-pulse" />
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-sm space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex w-16 h-16 bg-vpn-accent items-center justify-center rounded-2xl rotate-45 mb-4 shadow-[0_0_30px_rgba(0,242,255,0.4)]">
            <ShieldCheck className="w-10 h-10 text-vpn-bg -rotate-45" />
          </div>
          <h1 className="text-4xl font-black tracking-tighter">BOMBOM</h1>
          <p className="text-xs text-vpn-accent font-bold tracking-[0.4em] uppercase">Security Protocol 2026</p>
        </div>

        <div className="glass-panel p-8 space-y-6">
          <div className="flex bg-gray-900/50 p-1 rounded-xl">
            <button 
              onClick={() => setMode('signin')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${mode === 'signin' ? 'bg-gray-800 text-vpn-accent shadow-lg' : 'text-gray-500'}`}
            >
              SIGN IN
            </button>
            <button 
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${mode === 'signup' ? 'bg-gray-800 text-vpn-accent shadow-lg' : 'text-gray-500'}`}
            >
              SIGN UP
            </button>
          </div>

          <form onSubmit={handleAuth} className="space-y-4">
            <AnimatePresence mode="wait">
              {mode === 'signup' && (
                <motion.div
                  key="name"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="space-y-1"
                >
                  <label className="text-[10px] font-black uppercase text-gray-500 ml-1">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                    <input 
                      type="text" 
                      placeholder="Stealth Explorer" 
                      className="w-full bg-gray-800/50 border border-gray-700 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-vpn-accent focus:outline-none transition-all"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-gray-500 ml-1">Email Terminal</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="email" 
                  placeholder="name@nexus.com" 
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-vpn-accent focus:outline-none transition-all"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase text-gray-500 ml-1">Access Key</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-600" />
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  className="w-full bg-gray-800/50 border border-gray-700 rounded-xl py-3 pl-12 pr-4 text-sm focus:border-vpn-accent focus:outline-none transition-all"
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="w-full py-4 bg-vpn-accent text-vpn-bg font-black uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-vpn-accent/20 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-vpn-bg border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  {mode === 'signin' ? "INITIATE_SESSION" : "RESERVE_NODE"}
                  <ChevronRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="relative py-4">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-gray-800"></div></div>
            <div className="relative flex justify-center text-[10px] uppercase font-bold text-gray-500"><span className="bg-vpn-card px-4">Distributed Auth</span></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
             <button className="glass-panel py-3 flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                <Chrome className="w-4 h-4" />
                <span className="text-[10px] font-bold">GOOGLE</span>
             </button>
             <button className="glass-panel py-3 flex items-center justify-center gap-2 hover:bg-gray-800 transition-colors">
                <Github className="w-4 h-4" />
                <span className="text-[10px] font-bold">GITHUB</span>
             </button>
          </div>
        </div>

        <div className="text-center">
           <div className="inline-flex items-center gap-2 bg-vpn-accent/5 px-4 py-2 rounded-full border border-vpn-accent/20">
              <Zap className="w-3 h-3 text-vpn-accent" />
              <span className="text-[9px] font-mono text-vpn-accent uppercase tracking-widest leading-none">Quantum Encryption: v4.2 ENABLED</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
};
