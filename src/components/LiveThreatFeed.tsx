import React, { useEffect, useState, useRef } from "react";
import { useWebSocket } from "@/contexts/WebSocketContext";
import { DeepPacketInspector } from "./DeepPacketInspector";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, Copy, ShieldAlert, ShieldCheck } from "lucide-react";

const severityColors: Record<string, string> = {
  critical: "text-cyber-red",
  high: "text-cyber-amber",
  medium: "text-cyber-blue",
  low: "text-cyber-green",
};

const LiveThreatFeed = () => {
  const [threats, setThreats] = useState<any[]>([]);
  const { liveThreats } = useWebSocket();
  const [selectedThreat, setSelectedThreat] = useState<any | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const fetchThreats = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/ml-predictions/logs");
      const data = await res.json();
      setThreats(data.data || []);
    } catch (err) {
      console.error("Live feed error:", err);
    }
  };

  useEffect(() => {
    fetchThreats();
    const interval = setInterval(fetchThreats, 4000); 
    return () => clearInterval(interval);
  }, []);

  const allThreats = [...liveThreats, ...threats].slice(0, 50);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [allThreats]);

  const copyToClipboard = () => {
    const text = allThreats.map(t => `[${new Date(t.timestamp).toISOString()}] ${t.source_ip} -> ${t.target_ip} : ${t.threat_type || t.threatType} (${t.severity})`).join('\n');
    navigator.clipboard.writeText(text);
  };

  return (
    <div className="mt-6 font-mono">
      <DeepPacketInspector 
        threat={selectedThreat} 
        isOpen={!!selectedThreat} 
        onClose={() => setSelectedThreat(null)} 
      />

      <div className="glass-panel border-cyber-blue/40 rounded-lg overflow-hidden flex flex-col shadow-2xl">
        {/* Terminal Header */}
        <div className="bg-[#0a0f18] border-b border-cyber-blue/30 p-2 flex items-center justify-between">
          <div className="flex items-center gap-2 text-cyber-blue">
            <Terminal className="w-4 h-4" />
            <span className="text-xs uppercase tracking-widest font-bold">Terminal // Live_Threat_Streaming</span>
            <span className="w-2 h-2 rounded-full bg-cyber-green animate-pulse-green ml-2" />
          </div>
          <button onClick={copyToClipboard} className="text-gray-500 hover:text-cyber-blue transition-colors px-2" title="Copy Logs">
            <Copy className="w-4 h-4" />
          </button>
        </div>

        {/* Terminal Body */}
        <div 
          ref={scrollRef}
          className="bg-black/80 h-80 overflow-y-auto p-4 space-y-2 text-[11px] sm:text-xs font-mono leading-relaxed"
          style={{ scrollBehavior: 'smooth' }}
        >
          {allThreats.length === 0 && (
            <p className="text-cyber-blue/50 italic">Awaiting telemetry stream...</p>
          )}

          <AnimatePresence initial={false}>
            {allThreats.slice().reverse().map((t, i) => {
              const sevColor = severityColors[(t.severity || "").toLowerCase()] || "text-gray-400";
              const timeStr = t.timestamp ? new Date(t.timestamp).toLocaleTimeString() : new Date().toLocaleTimeString();
              const isCritical = (t.severity || "").toLowerCase() === "critical";

              return (
                <motion.div
                  key={t.id || `${i}-${t.timestamp}`}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  onClick={() => setSelectedThreat(t)}
                  className={`flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 py-1.5 px-2 hover:bg-cyber-blue/10 rounded cursor-pointer transition-colors border-l-2 border-transparent hover:border-cyber-blue group ${isCritical ? 'bg-cyber-red/5' : ''}`}
                >
                  <div className="flex gap-2 min-w-fit items-center">
                    <span className="text-gray-500">[{timeStr}]</span>
                    {isCritical ? <ShieldAlert className="w-3 h-3 text-cyber-red animate-pulse" /> : <ShieldCheck className="w-3 h-3 text-cyber-green" />}
                  </div>
                  
                  <span className={`font-semibold min-w-[140px] ${sevColor} group-hover:neon-glow`}>
                    {t.threatType || t.threat_type || "UNKNOWN_SIGNATURE"}
                  </span>
                  
                  <span className="text-gray-300 min-w-[120px]">
                    {t.source_ip || "0.0.0.0"} <span className="text-gray-600">{"->"}</span> {t.target_ip || "0.0.0.0"}
                  </span>
                  
                  <span className={`uppercase font-bold tracking-widest ml-auto sm:ml-0 ${sevColor}`}>
                    [{t.severity}]
                  </span>

                  <span className="text-cyber-blue opacity-50 text-right ml-auto hidden sm:block">
                    {t.status === "blocked" ? "BLOCKED" : "ANALYZING"}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
          <div className="text-cyber-blue animate-pulse pt-2">_</div>
        </div>
      </div>
    </div>
  );
};

export default LiveThreatFeed;