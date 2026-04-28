import { motion } from "framer-motion";
import { Database, Users, Car, Smartphone, Globe } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";

const datasets = [
  {
    name: "UNSW-NB15",
    icon: <Globe className="w-6 h-6" />,
    description: "Network intrusion detection dataset with 49 features covering 9 attack types. Primary training set for Decision Tree and Hybrid models.",
    records: "2,540,044",
    features: 49,
    accuracy: "96.4%",
    model: "Decision Tree + LDA/MLP Hybrid",
    attackTypes: ["Fuzzers", "Analysis", "Backdoors", "DoS", "Exploits", "Generic", "Reconnaissance", "Shellcode", "Worms"],
    color: "#00a31a",
  {
    name: "Student Network Activity",
    icon: <Users className="w-6 h-6" />,
    description: "College-level network traffic capturing student browsing patterns, lab activities, and anomalous access attempts on campus networks.",
    records: "485,230",
    features: 32,
    accuracy: "93.7%",
    model: "Random Forest + CNN",
    attackTypes: ["Unauthorized Access", "Data Exfiltration", "Credential Theft", "Proxy Evasion"],
    color: "#3b82f6",
  },
  {
    name: "Urban Traffic Data",
    icon: <Car className="w-6 h-6" />,
    description: "IoT traffic sensor data from smart city infrastructure, detecting anomalies in vehicle tracking systems and traffic controller networks.",
    records: "1,230,500",
    features: 28,
    accuracy: "91.2%",
    model: "LSTM + Decision Tree",
    attackTypes: ["Sensor Spoofing", "Signal Jamming", "Data Injection", "Controller Hijacking"],
    color: "#f59e0b",
  },
  {
    name: "Phone Security Logs",
    icon: <Smartphone className="w-6 h-6" />,
    description: "Mobile device security telemetry including app permissions, network requests, and behavioral anomaly detection from Android/iOS devices.",
    records: "890,120",
    features: 36,
    accuracy: "94.8%",
    model: "MLP Classifier + SVM",
    attackTypes: ["Malicious Apps", "SMS Phishing", "SIM Swapping", "Spyware Detection"],
    color: "#8b5cf6",
  },
];

const comparisonData = [
  { model: "Decision Tree", UNSW: 96.4, Student: 92.1, Traffic: 89.5, Phone: 91.2 },
  { model: "LDA + MLP", UNSW: 97.8, Student: 93.7, Traffic: 90.1, Phone: 93.4 },
  { model: "CNN", UNSW: 95.2, Student: 91.8, Traffic: 91.2, Phone: 94.8 },
  { model: "Hybrid", UNSW: 98.1, Student: 94.5, Traffic: 92.3, Phone: 95.1 },
];

const DatasetAnalysis = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-2xl font-bold text-primary neon-glow mb-1">DATASET ANALYSIS</h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          Multi-domain threat datasets — training & evaluation metrics
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {datasets.map((ds, i) => (
          <motion.div key={ds.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-dark border rounded-lg p-5 scanline" style={{ borderColor: ds.color, boxShadow: `0 0 15px ${ds.color}30` }}>
            <div className="flex items-center gap-3 mb-3">
              <span style={{ color: ds.color }}>{ds.icon}</span>
              <div>
                <h3 className="font-display text-base font-bold" style={{ color: ds.color }}>{ds.name}</h3>
                <span className="text-[10px] text-muted-foreground uppercase tracking-widest">{ds.model}</span>
              </div>
              <span className="ml-auto font-display text-xl font-bold" style={{ color: ds.color }}>{ds.accuracy}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">{ds.description}</p>
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div className="bg-background/40 rounded p-2 text-center">
                <p className="text-[10px] text-muted-foreground uppercase">Records</p>
                <p className="font-display font-bold text-sm text-foreground">{ds.records}</p>
              </div>
              <div className="bg-background/40 rounded p-2 text-center">
                <p className="text-[10px] text-muted-foreground uppercase">Features</p>
                <p className="font-display font-bold text-sm text-foreground">{ds.features}</p>
              </div>
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-1">Attack Types Detected:</p>
              <div className="flex flex-wrap gap-1">
                {ds.attackTypes.map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded border text-muted-foreground" style={{ borderColor: `${ds.color}40` }}>
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="glass-dark border border-primary rounded-lg neon-border p-5">
        <h3 className="font-display text-sm uppercase tracking-widest text-primary mb-4">Model Accuracy Comparison (%)</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={comparisonData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 15%)" />
            <XAxis dataKey="model" tick={{ fill: "#6b7280", fontSize: 11 }} />
            <YAxis domain={[85, 100]} tick={{ fill: "#6b7280", fontSize: 11 }} />
            <Tooltip contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(135 40% 20%)", color: "#e6edf3", fontSize: 12 }} />
            <Bar dataKey="UNSW" fill="#00a31a" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Student" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Traffic" fill="#f59e0b" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Phone" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>
    </div>
  );
};

export default DatasetAnalysis;
