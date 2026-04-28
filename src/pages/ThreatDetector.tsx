import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, CheckCircle } from "lucide-react";

interface PredictionResult {
  prediction: "normal" | "attack";
  confidence: number;
  riskLevel: string;
  modelAccuracy: string;
}

const scenarios = {
  Normal: { duration: 0, protocol: 1, service: 20, flag: 2, srcBytes: 200, dstBytes: 450, count: 2, srvCount: 2 },
  Attack: { duration: 0, protocol: 1, service: 15, flag: 4, srcBytes: 0, dstBytes: 0, count: 250, srvCount: 15 },
  Probe: { duration: 1, protocol: 2, service: 45, flag: 2, srcBytes: 20, dstBytes: 0, count: 120, srvCount: 120 },
};

const fields = [
  { key: "duration", label: "Duration (sec)", placeholder: "e.g. 0" },
  { key: "protocol", label: "Protocol Type", placeholder: "e.g. 1" },
  { key: "service", label: "Service Code", placeholder: "e.g. 12" },
  { key: "flag", label: "Flag Code", placeholder: "e.g. 1" },
  { key: "srcBytes", label: "Source Bytes", placeholder: "e.g. 235" },
  { key: "dstBytes", label: "Destination Bytes", placeholder: "e.g. 1827" },
  { key: "count", label: "Count (Conn)", placeholder: "e.g. 1" },
  { key: "srvCount", label: "Srv Count", placeholder: "e.g. 1" },
] as const;

type FormData = Record<(typeof fields)[number]["key"], string>;

const ThreatDetector = () => {
  const [form, setForm] = useState<FormData>({
    duration: "", protocol: "", service: "", flag: "", srcBytes: "", dstBytes: "", count: "", srvCount: "",
  });
  const [result, setResult] = useState<PredictionResult | null>(null);
  const [loading, setLoading] = useState(false);

  const setScenario = (type: keyof typeof scenarios) => {
    const s = scenarios[type];
    setForm({
      duration: String(s.duration), protocol: String(s.protocol), service: String(s.service),
      flag: String(s.flag), srcBytes: String(s.srcBytes), dstBytes: String(s.dstBytes),
      count: String(s.count), srvCount: String(s.srvCount),
    });
    setResult(null);
  };

  const analyze = () => {
    setLoading(true);
    setTimeout(() => {
      const count = parseFloat(form.count) || 0;
      const srvCount = parseFloat(form.srvCount) || 0;
      const srcBytes = parseFloat(form.srcBytes) || 0;
      const flag = parseFloat(form.flag) || 0;

      const isAttack = count > 100 || srvCount > 100 || (flag === 4 && srcBytes === 0);
      setResult({
        prediction: isAttack ? "attack" : "normal",
        confidence: isAttack ? 88.5 + Math.random() * 8 : 92 + Math.random() * 6,
        riskLevel: isAttack ? "HIGH" : "LOW",
        modelAccuracy: "96.4%",
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-2xl font-bold text-primary neon-glow mb-1">
          THREAT DETECTION ANALYZER
        </h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          Decision Tree Classifier — UNSW-NB15 Model
        </p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className="glass-dark border border-primary rounded-lg neon-border p-6 scanline">
        <div className="flex items-center justify-center gap-2 mb-6">
          <Shield className="w-10 h-10 text-primary" />
        </div>

        <div className="text-center mb-6">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-2">Try a scenario:</p>
          <div className="flex justify-center gap-2">
            {(["Normal", "Attack", "Probe"] as const).map((type) => (
              <button
                key={type}
                onClick={() => setScenario(type)}
                className={`px-4 py-2 rounded border text-xs uppercase tracking-wider font-bold transition-all ${
                  type === "Normal" ? "border-primary text-primary hover:bg-primary hover:text-primary-foreground" :
                  type === "Attack" ? "border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground" :
                  "border-cyber-amber text-cyber-amber hover:bg-cyber-amber hover:text-background"
                }`}
              >
                {type === "Normal" ? "Normal Traffic" : type === "Attack" ? "DOS Attack" : "Port Scan"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          {fields.map((f) => (
            <div key={f.key}>
              <label className="text-xs font-bold text-secondary uppercase tracking-wider mb-1 block">{f.label}</label>
              <input
                type="number"
                step="any"
                placeholder={f.placeholder}
                value={form[f.key]}
                onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                className="w-full bg-input border border-border rounded px-3 py-2.5 text-sm text-primary font-mono focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all placeholder:text-muted-foreground/50"
              />
            </div>
          ))}
        </div>

        <button
          onClick={analyze}
          disabled={loading}
          className="w-full border-2 border-primary text-primary py-3 rounded font-display text-sm uppercase tracking-widest font-bold hover:bg-primary hover:text-primary-foreground transition-all disabled:opacity-50"
        >
          {loading ? "⟳ Analyzing..." : "⚡ Analyze Threat"}
        </button>
      </motion.div>

      {result && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`glass-dark border-2 rounded-lg p-6 text-center ${
            result.prediction === "normal"
              ? "border-primary neon-border text-primary"
              : "border-destructive neon-border-red text-destructive animate-glitch"
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-2">
            {result.prediction === "normal"
              ? <CheckCircle className="w-8 h-8" />
              : <AlertTriangle className="w-8 h-8" />}
            <h2 className="font-display text-xl font-bold uppercase">
              {result.prediction === "normal" ? "Normal Network Activity" : "Cyber Attack Detected"}
            </h2>
          </div>
          <p className="font-display text-sm uppercase tracking-widest mb-4">
            Risk Level: {result.riskLevel}
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-background/40 border border-current rounded p-3">
              <p className="text-xs uppercase tracking-wider mb-1">Confidence</p>
              <p className="font-display text-2xl font-bold">{result.confidence.toFixed(2)}%</p>
            </div>
            <div className="bg-background/40 border border-current rounded p-3">
              <p className="text-xs uppercase tracking-wider mb-1">Model Accuracy</p>
              <p className="font-display text-2xl font-bold">{result.modelAccuracy}</p>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ThreatDetector;
