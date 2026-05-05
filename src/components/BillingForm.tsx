import { motion } from "motion/react";
import { ChevronLeft, CreditCard, ShieldCheck } from "lucide-react";
import { useVpnStore } from "@/src/store/useVpnStore";
import { useState } from "react";

export const BillingForm = () => {
  const { setProfileSubView } = useVpnStore();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setProfileSubView('main');
    }, 2000);
  };

  const Input = ({ label, placeholder, half, type = "text" }: any) => (
    <div className={half ? "flex-1" : "w-full"}>
      <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1.5 ml-1">{label} *</label>
      <input 
        type={type}
        required
        placeholder={placeholder}
        className="w-full bg-gray-900/50 border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vpn-accent focus:ring-1 focus:ring-vpn-accent/30 transition-all placeholder:text-gray-700"
      />
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="space-y-6"
    >
      <div className="flex items-center gap-4 mb-4">
        <button 
          onClick={() => setProfileSubView('main')}
          className="w-10 h-10 glass-panel flex items-center justify-center hover:bg-gray-800 transition-colors"
        >
          <ChevronLeft className="w-5 h-5 text-gray-400" />
        </button>
        <h2 className="text-xl font-bold tracking-tight">BILLING PORTAL</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="glass-panel p-6 space-y-4 border-vpn-accent/10">
          <Input label="Card Number" placeholder="**** **** **** ****" />
          
          <div className="flex gap-4">
            <Input label="Expiration" placeholder="MM/YY" half />
            <Input label="CVV" placeholder="***" half type="password" />
          </div>

          <div className="flex gap-4">
            <Input label="First Name" placeholder="John" half />
            <Input label="Last Name" placeholder="Doe" half />
          </div>

          <div className="w-full">
            <label className="block text-[10px] font-black uppercase text-gray-500 tracking-widest mb-1.5 ml-1">Country</label>
            <select className="w-full bg-gray-900/50 border border-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-vpn-accent transition-all appearance-none text-gray-400">
               <option>United States</option>
               <option>Germany</option>
               <option>United Kingdom</option>
               <option>Japan</option>
               <option>Singapore</option>
            </select>
          </div>

          <Input label="Billing Address Line 1" placeholder="123 Stealth St" />
          <Input label="Billing Address Line 2" placeholder="Suite 404 (Optional)" />
          
          <Input label="City" placeholder="Cyber City" />
        </div>

        <div className="p-4 glass-panel bg-vpn-accent/5 flex items-center gap-4">
           <ShieldCheck className="w-8 h-8 text-vpn-accent" />
           <p className="text-[10px] text-gray-500 font-medium leading-tight">
             All payment data is encrypted with <span className="text-vpn-accent">Quantum-Safe AES-512</span> before transmission. We do not store full card numbers on our local nodes.
           </p>
        </div>

        <button 
          type="submit"
          disabled={loading}
          className="w-full py-4 bg-vpn-accent text-vpn-bg font-black uppercase tracking-[0.2em] rounded-2xl hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-vpn-accent/20 disabled:opacity-50"
        >
          {loading ? "PROCESSING_PAYMENT..." : "UPGRADE_PROTOCOL_NOW"}
        </button>
      </form>
    </motion.div>
  );
};
