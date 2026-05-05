import { useVpnStore } from "@/src/store/useVpnStore";
import { useEffect, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

export const TelemetryGraph = () => {
  const { telemetry, isConnected } = useVpnStore();
  const [data, setData] = useState<{ time: string; down: number; up: number }[]>([]);

  useEffect(() => {
    if (!isConnected) {
      setData([]);
      return;
    }

    if (telemetry) {
      setData(prev => {
        const newData = [...prev, {
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
          down: parseFloat(telemetry.downSpeed),
          up: parseFloat(telemetry.upSpeed)
        }];
        // Keep last 20 points
        if (newData.length > 20) return newData.slice(1);
        return newData;
      });
    }
  }, [telemetry, isConnected]);

  if (!isConnected) return (
     <div className="h-32 flex items-center justify-center border-2 border-dashed border-gray-800 rounded-2xl">
        <span className="text-[10px] font-bold text-gray-700 tracking-widest uppercase">Awaiting Connection Telemetry</span>
     </div>
  );

  return (
    <div className="h-32 w-full glass-panel overflow-hidden p-2">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data}>
          <defs>
            <linearGradient id="colorDown" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3}/>
              <stop offset="95%" stopColor="#00f2ff" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Tooltip 
            contentStyle={{ backgroundColor: '#0d1117', border: '1px solid #1f2937', borderRadius: '8px', fontSize: '10px' }}
            itemStyle={{ color: '#00f2ff' }}
          />
          <Area 
            type="monotone" 
            dataKey="down" 
            stroke="#00f2ff" 
            fillOpacity={1} 
            fill="url(#colorDown)" 
            isAnimationActive={false}
          />
          <Area 
            type="monotone" 
            dataKey="up" 
            stroke="#a855f7" 
            fillOpacity={0.1} 
            fill="#a855f7" 
            isAnimationActive={false}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
