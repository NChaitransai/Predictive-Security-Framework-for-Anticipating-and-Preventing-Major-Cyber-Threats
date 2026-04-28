import { motion } from "framer-motion";
import LiveThreatFeed from "@/components/LiveThreatFeed";
import StatCard from "@/components/StatCard";
import { Shield, Zap, Radio, AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";

const LiveMonitor = () => {
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => setUptime((p) => p + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const sec = s % 60;
    return `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <div className="flex items-center gap-3">
          <span className="w-3 h-3 rounded-full bg-primary animate-pulse-green" />
          <h1 className="font-display text-2xl font-bold text-primary neon-glow">LIVE MONITOR</h1>
        </div>
        <p className="text-xs text-muted-foreground uppercase tracking-widest mt-1">
          Real-time threat detection & response system
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard title="Session Uptime" value={formatUptime(uptime)} icon={<Radio className="w-6 h-6" />} variant="green" />
        <StatCard title="Threats/Min" value={Math.floor(Math.random() * 15 + 5)} icon={<AlertTriangle className="w-6 h-6" />} variant="red" />
        <StatCard title="Block Rate" value="94.2%" icon={<Shield className="w-6 h-6" />} variant="blue" />
        <StatCard title="Avg Response" value="12ms" icon={<Zap className="w-6 h-6" />} variant="amber" />
      </div>

      <LiveThreatFeed />
    </div>
  );
};

export default LiveMonitor;
