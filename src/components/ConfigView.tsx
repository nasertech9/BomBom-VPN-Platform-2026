import { motion } from "motion/react";
import { Info, ShieldAlert, Cpu, Share2, ToggleLeft, ToggleRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/src/lib/utils";

export const ConfigView = () => {
  const [settings, setSettings] = useState({
    killSwitch: true,
    autoConnect: false,
    stealthMode: true,
    adBlock: true,
    smartRouting: true
  });

  const toggle = (key: keyof typeof settings) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const ConfigItem = ({ icon: Icon, title, desc, active, onClick }: any) => (
    <div className="glass-panel p-4 flex items-center justify-between group">
      <div className="flex items-center gap-4">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center transition-colors",
          active ? "bg-vpn-accent/10 text-vpn-accent" : "bg-gray-800 text-gray-500"
        )}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold">{title}</h4>
          <p className="text-[10px] text-gray-500 max-w-[180px]">{desc}</p>
        </div>
      </div>
      <button onClick={onClick} className="transition-transform active:scale-90">
        {active ? (
          <ToggleRight className="w-8 h-8 text-vpn-accent" />
        ) : (
          <ToggleLeft className="w-8 h-8 text-gray-700" />
        )}
      </button>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-4"
    >
      <div className="flex items-center justify-between px-2">
        <h2 className="text-xl font-bold tracking-tight">ENGINE CONFIG</h2>
        <div className="text-[10px] text-gray-500 font-mono">v4.2.0-STABLE</div>
      </div>

      <div className="grid gap-3">
        <ConfigItem 
          icon={ShieldAlert}
          title="Kill Switch"
          desc="Blocks all internet traffic if the VPN connection drops."
          active={settings.killSwitch}
          onClick={() => toggle('killSwitch')}
        />
        <ConfigItem 
          icon={Cpu}
          title="Smart Routing"
          desc="AI-driven path selection for lowest latency."
          active={settings.smartRouting}
          onClick={() => toggle('smartRouting')}
        />
        <ConfigItem 
          icon={Info}
          title="Stealth Mode"
          desc="Obfuscates traffic to bypass strict firewalls/DPI."
          active={settings.stealthMode}
          onClick={() => toggle('stealthMode')}
        />
        <ConfigItem 
          icon={Share2}
          title="Ad Block"
          desc="Automatically filters malicious trackers and ads."
          active={settings.adBlock}
          onClick={() => toggle('adBlock')}
        />
      </div>

      <div className="p-4 glass-panel bg-yellow-500/5 border-yellow-500/20">
         <p className="text-[10px] text-yellow-500/80 font-medium leading-relaxed">
           <span className="font-bold">SYSTEM NOTICE:</span> Advanced configurations require a device restart to apply kernel-level network changes.
         </p>
      </div>
    </motion.div>
  );
};
