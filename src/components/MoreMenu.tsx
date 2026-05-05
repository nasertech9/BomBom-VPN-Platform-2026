import { motion, AnimatePresence } from "motion/react";
import { X, HelpCircle, FileText, Database, Shield, Monitor, LifeBuoy, Ghost, ChevronLeft, Terminal, AlertCircle, CheckCircle2, ShieldAlert, Zap } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { cn } from "@/src/lib/utils";
import { useState } from "react";

export const MoreMenu = () => {
  const { isMoreMenuOpen, setIsMoreMenuOpen, moreMenuSubView, setMoreMenuSubView } = useVpnStore();
  const [isDiagnosticRunning, setIsDiagnosticRunning] = useState(false);

  const menuItems = [
    { icon: HelpCircle, label: "Help Center", color: "text-blue-400", view: 'help' as const },
    { icon: FileText, label: "Privacy Policy", color: "text-gray-400", view: 'privacy' as const },
    { icon: Database, label: "App Logs", color: "text-purple-400", view: 'logs' as const },
    { icon: Shield, label: "System Audit", color: "text-green-400", view: 'audit' as const },
  ];

  const renderContent = () => {
    if (isDiagnosticRunning) return <DiagnosticView onComplete={() => setIsDiagnosticRunning(false)} />;

    switch (moreMenuSubView) {
      case 'help': return <HelpCenter onBack={() => setMoreMenuSubView('main')} />;
      case 'privacy': return <PrivacyView onBack={() => setMoreMenuSubView('main')} />;
      case 'logs': return <AppLogs onBack={() => setMoreMenuSubView('main')} />;
      case 'audit': return <SystemAudit onBack={() => setMoreMenuSubView('main')} onStartDiagnostic={() => setIsDiagnosticRunning(true)} />;
      default:
        return (
          <div className="space-y-2">
            {menuItems.map((item, idx) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onClick={() => setMoreMenuSubView(item.view)}
                className="w-full p-4 glass-panel flex items-center gap-4 group hover:border-vpn-accent/30 transition-all text-left"
              >
                <div className={cn("w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center group-hover:border-vpn-accent/50", item.color)}>
                  <item.icon className="w-5 h-5" />
                </div>
                <span className="text-sm font-bold">{item.label}</span>
              </motion.button>
            ))}
          </div>
        );
    }
  };

  return (
    <AnimatePresence>
      {isMoreMenuOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMoreMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-80 bg-vpn-card border-l border-vpn-border z-[120] p-6 shadow-2xl flex flex-col"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold tracking-tight uppercase">
                {isDiagnosticRunning ? 'Diagnostic' : (moreMenuSubView === 'main' ? 'Options' : moreMenuSubView)}
              </h2>
              <button 
                onClick={() => {
                   setIsMoreMenuOpen(false);
                   setIsDiagnosticRunning(false);
                }}
                className="w-10 h-10 glass-panel flex items-center justify-center hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto pr-2 scrollbar-none">
              {renderContent()}
            </div>

            {moreMenuSubView === 'main' && !isDiagnosticRunning && (
              <div className="mt-8 pt-8 border-t border-gray-800 shrink-0">
                <div className="p-4 glass-panel bg-vpn-accent/5 flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-vpn-accent animate-pulse" />
                  <span className="text-[10px] font-mono text-vpn-accent uppercase tracking-widest">v4.2.0-STABLE READY</span>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

function ViewHeader({ title, onBack }: { title: string; onBack: () => void }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <button onClick={onBack} className="p-2 glass-panel hover:bg-gray-800 transition-colors">
        <ChevronLeft className="w-4 h-4 text-gray-400" />
      </button>
      <span className="text-xs font-black uppercase tracking-widest text-gray-500">{title}</span>
    </div>
  );
}

function HelpCenter({ onBack }: { onBack: () => void }) {
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'system', text: 'SYSTEM: Handshake established with support node BOMBOM-ALPHA.' },
    { role: 'agent', text: 'AGENT: Welcome to the 2026 Support Mesh. How can I assist your terminal today?' }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const faqs = [
    { q: "What is Protocol 2026?", a: "The ultimate encryption standard utilizing orbital node networks." },
    { q: "Why is latency flickering?", a: "High solar activity can affect quantum-entangled links temporarily." },
    { q: "How to reset Access Key?", a: "Visit the main terminal or contact support with your HW-ID." },
  ];

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isTyping) return;

    const userMsg = inputText.trim();
    setMessages(prev => [...prev, { role: 'user', text: `USER: ${userMsg}` }]);
    setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let response = "AGENT: Processing signal... Request re-routed via orbital node BB-IX.";
      
      const lowerMsg = userMsg.toLowerCase();
      if (lowerMsg.includes('protocol') || lowerMsg.includes('2026')) {
        response = "AGENT: Protocol 2026 utilizes Post-Quantum encryption (PQE-512). Your data is unreadable even by current exascale computers.";
      } else if (lowerMsg.includes('ping') || lowerMsg.includes('lag') || lowerMsg.includes('slow')) {
        response = "AGENT: Minor atmospheric interference detected in the satellite link. Optimizing your buffer for UDP streaming now. Standby.";
      } else if (lowerMsg.includes('rewards') || lowerMsg.includes('points') || lowerMsg.includes('money')) {
        response = "AGENT: Your terminal points are secured in our distributed ledger. Access the 'Loyalty' tab in your Profile to redeem for node boosts.";
      } else if (lowerMsg.includes('help') || lowerMsg.includes('how')) {
        response = "AGENT: I can assist with node connectivity, protocol upgrades, or account maintenance. Just specify your terminal ID.";
      } else if (lowerMsg.includes('hello') || lowerMsg.includes('hi')) {
        response = "AGENT: Connection established. I am the BOMBOM-ALPHA support entity. Awaiting your instructions.";
      }

      setMessages(prev => [...prev, { role: 'agent', text: response }]);
      setIsTyping(false);
    }, 1500);
  };

  if (chatOpen) return (
    <div className="space-y-4">
       <ViewHeader title="Live Agent Support" onBack={() => setChatOpen(false)} />
       <div className="glass-panel p-4 h-[440px] bg-black/40 flex flex-col">
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-none mb-4">
             {messages.map((msg, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "p-3 rounded-2xl text-[10px] leading-relaxed",
                    msg.role === 'system' && "bg-gray-800/30 text-gray-500 italic",
                    msg.role === 'agent' && "bg-vpn-accent/10 text-vpn-accent border border-vpn-accent/20 rounded-tl-none mr-8 shadow-lg shadow-vpn-accent/5",
                    msg.role === 'user' && "bg-gray-800/50 text-white rounded-tr-none ml-8 border border-gray-700"
                  )}
                >
                   <p className="font-mono">{msg.text}</p>
                </div>
             ))}
             {isTyping && (
                <div className="bg-vpn-accent/5 p-3 rounded-2xl rounded-tl-none mr-8 flex gap-1 items-center">
                   <div className="w-1 h-1 bg-vpn-accent rounded-full animate-bounce [animation-delay:-0.3s]" />
                   <div className="w-1 h-1 bg-vpn-accent rounded-full animate-bounce [animation-delay:-0.15s]" />
                   <div className="w-1 h-1 bg-vpn-accent rounded-full animate-bounce" />
                </div>
             )}
          </div>
          <form onSubmit={handleSendMessage} className="relative shrink-0">
             <input 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Send terminal command..." 
                className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-[10px] font-mono focus:border-vpn-accent focus:outline-none focus:ring-1 focus:ring-vpn-accent/30 transition-all text-white placeholder:text-gray-700" 
             />
             <button type="submit" className="absolute right-2 top-1/2 -translate-y-1/2 text-vpn-accent p-2 hover:scale-110 transition-transform"><Zap className="w-4 h-4" /></button>
          </form>
       </div>
    </div>
  );

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
      <ViewHeader title="Support Resources" onBack={onBack} />
      <div className="space-y-3">
        {faqs.map(faq => (
          <div key={faq.q} className="glass-panel p-4 space-y-2 group hover:border-vpn-accent/20 transition-all">
            <h4 className="text-xs font-bold text-vpn-accent">{faq.q}</h4>
            <p className="text-[10px] text-gray-400 font-medium leading-relaxed">{faq.a}</p>
          </div>
        ))}
        <button 
          onClick={() => setChatOpen(true)}
          className="w-full py-4 bg-vpn-accent/10 border border-vpn-accent/30 text-vpn-accent text-xs font-black uppercase tracking-[0.2em] rounded-2xl hover:bg-vpn-accent/20 transition-all flex items-center justify-center gap-2 group"
        >
          <LifeBuoy className="w-4 h-4 group-hover:rotate-12 transition-transform" />
          OPEN LIVE CHAT
        </button>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-2">
         <button className="glass-panel p-3 flex flex-col items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            <span className="text-[8px] font-bold uppercase tracking-widest text-gray-500">Documentation</span>
         </button>
         <button className="glass-panel p-3 flex flex-col items-center gap-2">
            <AlertCircle className="w-4 h-4 text-amber-500" />
            <span className="text-[8px] font-bold uppercase tracking-widest text-gray-500">Node Status</span>
         </button>
      </div>
    </motion.div>
  );
}

function PrivacyView({ onBack }: { onBack: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
      <ViewHeader title="Legal Framework" onBack={onBack} />
      <div className="glass-panel p-4 h-[400px] overflow-y-auto text-[10px] text-gray-500 font-mono leading-relaxed space-y-4">
        <p className="text-white font-bold">1. ZERO-LOG POLICY</p>
        <p>BomBomVPN operates on volatile RAM-only nodes. No data is persisted to physical storage. Session metadata is purged instantly upon termination.</p>
        <p className="text-white font-bold">2. ENCRYPTION</p>
        <p>Multi-layered AES-512 with handshake-per-packet rotation. No backdoors exist for any jurisdiction.</p>
        <p className="text-white font-bold">3. TRACKING</p>
        <p>No cookies, no trackers, no telemetrics beyond live throughput displayed in your terminal.</p>
      </div>
    </motion.div>
  );
}

function AppLogs({ onBack }: { onBack: () => void }) {
  const [logs] = useState([
    { t: "13:49:12", m: "SYS: Handshake verified via CH-Zurich", s: "success" },
    { t: "13:49:15", m: "NET: MTU adjusted to 1500 for optimization", s: "info" },
    { t: "13:49:44", m: "AUTH: Quantum key rotated successfully", s: "secure" },
    { t: "13:51:02", m: "WARN: High packet loss on JP-Tokyo node", s: "warn" },
    { t: "13:52:10", m: "SYS: Background sync completed", s: "info" },
    { t: "13:55:00", m: "NET: Orbital link stabilized", s: "success" },
    { t: "13:58:22", m: "SEC: Blocked 4 suspicious pings from 192.x.x.x", s: "secure" },
  ]);

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
      <ViewHeader title="Terminal Output" onBack={onBack} />
      <div className="glass-panel p-3 bg-black/50 border-gray-800 h-[450px] font-mono overflow-y-auto space-y-2">
        <div className="flex gap-2 text-[9px] text-gray-700 mb-4 tracking-widest border-b border-gray-800 pb-2">
           <Terminal className="w-3 h-3" />
           <span>DEBUG_LOG_S4_v2026</span>
        </div>
        {logs.map((log, i) => (
          <div key={i} className="flex gap-2 text-[10px]">
            <span className="text-gray-600 shrink-0">[{log.t}]</span>
            <span className={cn(
              log.s === 'success' && "text-green-500",
              log.s === 'info' && "text-blue-400",
              log.s === 'secure' && "text-vpn-accent",
              log.s === 'warn' && "text-amber-500",
            )}>
              {log.m}
            </span>
          </div>
        ))}
        <div className="pt-2 animate-pulse text-vpn-accent text-[10px]">_</div>
      </div>
    </motion.div>
  );
}

function SystemAudit({ onBack, onStartDiagnostic }: { onBack: () => void; onStartDiagnostic: () => void }) {
  const checks = [
    { label: "IP Leak Protection", status: "Active", icon: Shield },
    { label: "DNS Encryption", status: "Secure", icon: Ghost },
    { label: "Kill Switch State", status: "Armed", icon: AlertCircle },
    { label: "Node Verification", status: "Verified", icon: CheckCircle2 },
  ];

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
      <ViewHeader title="Security Audit" onBack={onBack} />
      <div className="space-y-3">
        <div className="glass-panel p-6 bg-green-500/5 border-green-500/20 text-center space-y-3 relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-0.5 bg-green-500/10 animate-scan pointer-events-none" />
           <ShieldAlert className="w-12 h-12 text-green-500 mx-auto drop-shadow-[0_0_10px_rgba(34,197,94,0.4)]" />
           <div>
              <h4 className="text-xl font-bold text-green-500 tracking-tighter uppercase">100% Secure</h4>
              <p className="text-[10px] text-gray-500 font-mono">LAST SCAN: 2 MINUTES AGO</p>
           </div>
        </div>
        <div className="grid gap-2">
           {checks.map(check => (
             <div key={check.label} className="glass-panel p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                   <check.icon className="w-4 h-4 text-gray-500" />
                   <span className="text-xs font-bold uppercase tracking-tighter">{check.label}</span>
                </div>
                <span className="text-[10px] font-mono font-black text-green-500 uppercase tracking-widest">{check.status}</span>
             </div>
           ))}
        </div>
        <button 
           onClick={onStartDiagnostic}
           className="w-full py-4 bg-gray-900 border border-gray-800 text-xs font-black uppercase tracking-[0.2em] rounded-xl hover:bg-gray-800 transition-all flex items-center justify-center gap-3 group relative overflow-hidden active:scale-95 shadow-xl shadow-black/40"
        >
           <Monitor className="w-4 h-4 text-vpn-accent group-hover:scale-110 transition-transform" />
           RUN DEEP DIAGNOSTIC
           <div className="absolute inset-0 bg-vpn-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
        </button>
      </div>
    </motion.div>
  );
}

function DiagnosticView({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);
  const steps = [
    "CHECKING_K_STACK_STABILITY...",
    "VERIFYING_QUANTUM_HANDSHAKE...",
    "FLUSHING_DNS_RESOLVER...",
    "BYPASSING_DEEP_PACKET_INSPECTION...",
    "STABILIZING_TUNNEL_INTERFACE...",
    "SYSTEM_OPTIMIZED_V2026"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 2000);
          return 100;
        }
        return p + Math.random() * 8;
      });
    }, 400);

    const stepInterval = setInterval(() => {
       setStep(s => (s < steps.length - 1 ? s + 1 : s));
    }, 2800);

    return () => {
      clearInterval(interval);
      clearInterval(stepInterval);
    };
  }, [onComplete]);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8 flex flex-col items-center justify-center pt-12">
       <div className="relative">
          <motion.div 
            animate={{ rotate: 360, scale: [1, 1.1, 1] }} 
            transition={{ rotate: { duration: 2, repeat: Infinity, ease: 'linear' }, scale: { duration: 1, repeat: Infinity } }}
            className="w-40 h-40 border-b-2 border-vpn-accent rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(0,242,255,0.2)]"
          />
          <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-vpn-accent" />
          <div className="absolute inset-x-0 -bottom-8 text-center text-[10px] font-mono text-vpn-accent uppercase tracking-widest animate-pulse">Running Scan...</div>
       </div>

       <div className="w-full space-y-4">
          <div className="flex justify-between items-end">
             <div className="space-y-1">
                <p className="text-[10px] font-black text-gray-500 uppercase">Current Procedure</p>
                <div className="text-xs font-mono text-white tracking-widest">{steps[step]}</div>
             </div>
             <div className="text-2xl font-black text-vpn-accent font-mono">{Math.min(100, Math.round(progress))}%</div>
          </div>
          
          <div className="h-1.5 w-full bg-gray-900 rounded-full overflow-hidden border border-gray-800">
             <motion.div 
                animate={{ width: `${progress}%` }} 
                className="h-full bg-vpn-accent shadow-[0_0_15px_rgba(0,242,255,0.8)]" 
             />
          </div>
       </div>

       <div className="p-4 glass-panel bg-black/40 w-full space-y-2">
          {steps.slice(0, step + 1).map((s, idx) => (
             <div key={idx} className="flex items-center gap-2 text-[10px] font-mono">
                <CheckCircle2 className="w-3 h-3 text-green-500" />
                <span className="text-gray-400">{s.split('...')[0]}</span>
                <span className="text-green-500 ml-auto shrink-0">[OK]</span>
             </div>
          ))}
       </div>

       <div className="text-[10px] text-gray-500 font-mono tracking-tighter opacity-50 text-center">
          MEMORY_ADDR: 0x{Math.floor(Math.random() * 0xFFFFFF).toString(16).toUpperCase()}<br/>
          KERNEL_STABILITY: STABLE_V4.2
       </div>
    </motion.div>
  );
}

