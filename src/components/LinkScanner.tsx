import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShieldAlert, ShieldCheck, Link as LinkIcon, AlertTriangle, Loader2 } from "lucide-react";
import { useEffect, useRef } from "react";

export const LinkScanner = () => {
  const [url, setUrl] = useState("");
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<{ safe: boolean; riskLevel: string; reasons: string[] } | null>(null);
  const playEmergencySiren = () => {
    try {
      const AudioContextCtor = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextCtor) return;
      const ctx = new AudioContextCtor();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = "square";
      
      const now = ctx.currentTime;
      // Synthesize a sweeping emergency "Air Raid / Police" siren effect for 10 seconds
      for (let i = 0; i < 20; i++) {
        osc.frequency.setValueAtTime(600, now + i * 0.5);
        osc.frequency.linearRampToValueAtTime(1200, now + i * 0.5 + 0.25);
        osc.frequency.linearRampToValueAtTime(600, now + i * 0.5 + 0.5);
      }
      
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.15, now + 0.1);
      gain.gain.setValueAtTime(0.15, now + 9.5);
      gain.gain.linearRampToValueAtTime(0, now + 10);
      
      osc.start(now);
      osc.stop(now + 10);
    } catch (error) {
      console.error("Emergency siren failed", error);
    }
  };

  const handleScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setIsScanning(true);
    setResult(null);

    try {
      const API_URL = import.meta.env.VITE_API_ORIGIN || `http://${window.location.hostname}:5000`;
      const res = await fetch(`${API_URL}/api/ml-predictions/scan-url`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url })
      });
      const data = await res.json();

      // Artificial delay for the cool animation aspect
      setTimeout(() => {
        setIsScanning(false);
        setResult(data);
        if (data && !data.safe && data.riskLevel === "critical") {
          playEmergencySiren();
        }
      }, 1500);

    } catch (err) {
      console.error(err);
      setIsScanning(false);
      setResult({ safe: false, riskLevel: "error", reasons: ["Failed to connect to backend engine."] });
    }
  };

  return (
    <div className="glass-panel rounded-xl p-6 relative overflow-hidden flex flex-col h-full">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -m-8 w-32 h-32 bg-cyber-blue/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 bg-cyber-blue/10 text-cyber-blue rounded-lg border border-cyber-blue/30">
            <LinkIcon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display font-bold text-lg text-white">Deep Link Scanner</h3>
            <p className="text-sm text-gray-400">Instantly analyze URLs for phishing or malware</p>
          </div>
        </div>

        <form onSubmit={handleScan} className="relative mb-6">
          <input
            type="text"
            placeholder="Paste URL to scan (e.g., https://suspicious-link.com)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full bg-black/40 border border-cyber-blue/30 rounded-lg py-3 pl-4 pr-32 text-white placeholder-gray-500 focus:outline-none focus:border-cyber-blue focus:ring-1 focus:ring-cyber-blue transition-all font-mono text-sm"
            disabled={isScanning}
          />
          <button
            type="submit"
            disabled={isScanning || !url.trim()}
            className="absolute right-1 top-1 bottom-1 px-4 bg-cyber-blue/20 hover:bg-cyber-blue/40 text-cyber-blue border border-cyber-blue/50 rounded-md font-semibold text-sm transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wider"
          >
            {isScanning ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Scanning
              </>
            ) : (
              <>
                <Search className="w-4 h-4" />
                Analyze
              </>
            )}
          </button>
        </form>

        {/* Scan Animation Container */}
        <AnimatePresence>
          {isScanning && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="relative w-full h-12 bg-cyber-blue/10 border border-cyber-blue/30 rounded-lg overflow-hidden flex items-center justify-center mb-4 shrink-0"
            >
              {/* Scanline */}
              <div className="absolute inset-0 w-[20%] bg-gradient-to-r from-transparent via-cyber-blue/50 to-transparent animate-scan horizontal opacity-70" style={{ animation: "scan 1.5s linear infinite" }} />
              <span className="text-xs font-mono text-cyber-blue uppercase tracking-widest animate-pulse">Running Neural Heuristics...</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Results Container */}
        <AnimatePresence>
          {result && !isScanning && (
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="mt-auto"
            >
              {result.safe ? (
                <div className="bg-cyber-green/10 border border-cyber-green/40 rounded-lg p-4 flex gap-4">
                  <div className="p-2 bg-cyber-green/20 rounded-full h-fit text-cyber-green neon-glow">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-cyber-green uppercase tracking-wide text-sm font-display mb-1 flex items-center gap-2">
                      Scan Complete: Link is Safe
                    </h4>
                    <p className="text-xs text-gray-400 font-mono">{result.reasons[0]}</p>
                  </div>
                </div>
              ) : (
                <div className="bg-cyber-red/10 border border-cyber-red/50 rounded-lg p-4 flex gap-4 relative overflow-hidden">
                  <div className="absolute inset-0 pointer-events-none border-2 border-cyber-red/50 rounded-lg animate-pulse" />
                  <div className="p-2 bg-cyber-red/20 rounded-full h-fit text-cyber-red neon-glow-red">
                    <ShieldAlert className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-bold text-cyber-red uppercase tracking-wide text-sm font-display mb-1 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      {result.riskLevel === "critical" ? "Critical Threat Detected" : "Suspicious Link"}
                    </h4>
                    <ul className="text-xs text-gray-300 font-mono list-disc list-inside space-y-1">
                      {result.reasons.map((reason, idx) => (
                        <li key={idx}>{reason}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default LinkScanner;
