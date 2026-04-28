import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Radar, ShieldAlert, ShieldCheck, Wifi, Loader2, AlertTriangle } from "lucide-react";

export interface NetworkDevice {
  ip: string;
  mac: string;
  type: string;
  isThreat: boolean;
  status: "Safe" | "Suspicious" | "Rogue Device";
}

const LocalRadar = () => {
  const [devices, setDevices] = useState<NetworkDevice[]>([]);
  const [isScanning, setIsScanning] = useState(false);

  const scanNetwork = async () => {
    setIsScanning(true);
    try {
      const API_URL = import.meta.env.VITE_API_ORIGIN || `http://${window.location.hostname}:5000`;
      const res = await fetch(`${API_URL}/api/network/surroundings`);
      const data = await res.json();
      
      // Artificial delay for UI scanning effect
      setTimeout(() => {
        setDevices(data.data || []);
        setIsScanning(false);
      }, 2000);
    } catch (err) {
      console.error("LocalRadar fetch error:", err);
      setIsScanning(false);
    }
  };

  useEffect(() => {
    scanNetwork();
  }, []);

  const threats = devices.filter(d => d.isThreat);

  return (
    <div className="glass-panel rounded-xl p-6 relative overflow-hidden flex flex-col h-full border border-cyber-blue/20">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-cyber-purple/10 text-cyber-purple rounded-lg border border-cyber-purple/30">
            <Radar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white">Local Surroundings</h3>
            <p className="text-sm text-gray-400">Scan nearby Wi-Fi / LAN for rogue devices</p>
          </div>
        </div>
        <button
          onClick={scanNetwork}
          disabled={isScanning}
          className="px-4 py-2 bg-cyber-purple/20 hover:bg-cyber-purple/40 text-cyber-purple border border-cyber-purple/50 rounded-md font-semibold text-sm transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
        >
          {isScanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Radar className="w-4 h-4" />}
          {isScanning ? "Scanning Area" : "Active Ping"}
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative min-h-[250px] mb-6 border border-cyber-purple/20 rounded-lg bg-black/40 overflow-hidden">
        {/* Radar Background Animation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-32 h-32 rounded-full border border-cyber-purple/20 absolute" />
          <div className="w-64 h-64 rounded-full border border-cyber-purple/20 absolute" />
          <div className="w-96 h-96 rounded-full border-dashed border border-cyber-purple/20 absolute animate-[spin_20s_linear_infinite]" />
          {isScanning && (
            <div className="absolute w-[200%] h-[200%] bg-[conic-gradient(from_0deg,transparent_0deg,rgba(139,92,246,0.2)_90deg,transparent_90deg)] animate-[spin_2s_linear_infinite] rounded-full" />
          )}
        </div>

        {/* Device Dots */}
        {!isScanning && devices.map((dev, idx) => {
          const angle = (idx * (360 / devices.length)) * (Math.PI / 180);
          const radius = dev.isThreat ? 60 : 100 + Math.random() * 40;
          const x = Math.cos(angle) * radius;
          const y = Math.sin(angle) * radius;

          return (
            <motion.div
              key={dev.mac + idx}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="absolute group"
              style={{ transform: `translate(${x}px, ${y}px)` }}
            >
              <div className={`p-1.5 rounded-full ${dev.isThreat ? "bg-cyber-red animate-pulse" : "bg-cyber-green"} shadow-[0_0_15px_currentColor]`}>
                {dev.isThreat ? <ShieldAlert className="w-3 h-3 text-white" /> : <Wifi className="w-3 h-3 text-black" />}
              </div>
              {/* Tooltip */}
              <div className="absolute top-[120%] left-1/2 -translate-x-1/2 mt-2 w-max bg-black/90 p-2 rounded border border-cyber-blue/30 opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                <p className="text-[10px] font-mono text-gray-300">IP: {dev.ip}</p>
                <p className="text-[10px] font-mono text-gray-500">MAC: {dev.mac}</p>
                <p className={`text-xs font-bold uppercase mt-1 ${dev.isThreat ? "text-cyber-red" : "text-cyber-green"}`}>
                  {dev.status}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>

      <div className="space-y-3">
        {threats.length > 0 ? (
          <div className="bg-cyber-red/10 border border-cyber-red/50 rounded-lg p-3 flex gap-3 items-center">
            <AlertTriangle className="w-5 h-5 text-cyber-red animate-pulse" />
            <div>
              <h4 className="text-sm font-bold text-cyber-red uppercase font-display">
                {threats.length} Rogue Device{threats.length > 1 ? "s" : ""} Detected
              </h4>
               <p className="text-xs text-gray-400 font-mono">Unknown MAC structures identified in local proximity.</p>
            </div>
          </div>
        ) : (
          <div className="bg-cyber-green/10 border border-cyber-green/30 rounded-lg p-3 flex gap-3 items-center">
             <ShieldCheck className="w-5 h-5 text-cyber-green" />
             <div>
              <h4 className="text-sm font-bold text-cyber-green uppercase font-display">
                Surroundings Secure
              </h4>
              <p className="text-xs text-gray-400 font-mono">{devices.length} verified devices inside LAN perimeter.</p>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LocalRadar;
