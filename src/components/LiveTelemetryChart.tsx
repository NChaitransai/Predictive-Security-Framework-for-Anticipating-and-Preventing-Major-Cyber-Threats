import { useState, useEffect } from "react";
import { useWebSocket } from "@/contexts/WebSocketContext";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Activity } from "lucide-react";

export const LiveTelemetryChart = () => {
  const { liveThreats } = useWebSocket();
  const [data, setData] = useState<{ time: string; threats: number }[]>([]);

  // Generate initial empty dataset for the last 60 seconds
  useEffect(() => {
    const initialData = Array.from({ length: 60 }).map((_, i) => ({
      time: i.toString(),
      threats: 0,
    }));
    setData(initialData);
  }, []);

  // Update chart data every second
  useEffect(() => {
    const interval = setInterval(() => {
      setData((currentData) => {
        const newData = [...currentData.slice(1)]; // Remove oldest entry
        
        // Count threats received in the last second
        const now = Date.now();
        const recentThreats = liveThreats.filter(
          (t) => now - new Date(t.timestamp).getTime() < 1000
        ).length;
        
        // Add new entry, ensuring some random noise for visual "pulse" even when idle
        const simulatedPulse = recentThreats > 0 ? recentThreats : (Math.random() > 0.8 ? Math.floor(Math.random() * 3) : 0);

        newData.push({
          time: new Date().toLocaleTimeString([], { second: "2-digit" }),
          threats: simulatedPulse,
        });

        return newData;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [liveThreats]);

  return (
    <div className="glass-panel rounded-xl p-5 border border-cyber-blue/30 h-full flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="text-cyber-blue w-5 h-5 animate-pulse" />
        <h3 className="font-display font-bold uppercase text-sm tracking-wider text-white">Live Telemetry Pulse</h3>
      </div>
      
      <div className="flex-1 w-full relative">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(var(--cyber-blue))" stopOpacity={0.5} />
                <stop offset="95%" stopColor="hsl(var(--cyber-blue))" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--cyber-blue) / 0.1)" vertical={false} />
            <XAxis dataKey="time" hide />
            <YAxis hide domain={['auto', 'auto']} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(220 18% 10% / 0.9)",
                borderColor: "hsl(var(--cyber-blue) / 0.5)",
                color: "#fff",
                fontFamily: "var(--font-mono, monospace)"
              }}
              itemStyle={{ color: "hsl(var(--cyber-blue))" }}
              labelStyle={{ display: "none" }}
            />
            <Area
              type="monotone"
              dataKey="threats"
              stroke="hsl(var(--cyber-blue))"
              fillOpacity={1}
              fill="url(#colorThreats)"
              isAnimationActive={false} // Disable recharts animation to make the interval slide smooth
            />
          </AreaChart>
        </ResponsiveContainer>
        
        {/* Glow overlay effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-transparent to-cyber-blue/5 pointer-events-none" />
      </div>
    </div>
  );
};
export default LiveTelemetryChart;
