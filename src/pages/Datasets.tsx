import { motion } from "framer-motion";
import { Database, Wifi, GraduationCap, Smartphone, Car, BarChart3, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar } from "recharts";

const datasets = [
  {
    icon: Wifi,
    name: "UNSW-NB15 Network Traffic",
    records: "2,540,044",
    features: 49,
    description: "Primary dataset for network intrusion detection. Contains modern attack types including Fuzzers, Analysis, Backdoors, DoS, Exploits, Generic, Reconnaissance, Shellcode, and Worms.",
    models: ["Decision Tree", "LDA", "MLP Classifier", "CNN", "Hybrid Model"],
    accuracy: 96.4,
    source: "University of NSW, Australia",
    color: "cyber-green",
  },
  {
    icon: GraduationCap,
    name: "Student Records Security",
    records: "150,000",
    features: 32,
    description: "College-level student information dataset for detecting unauthorized access, data breaches, and insider threats targeting educational institution databases.",
    models: ["Random Forest", "SVM", "MLP Classifier"],
    accuracy: 94.2,
    source: "Multi-university consortium",
    color: "cyber-blue",
  },
  {
    icon: Car,
    name: "Traffic Flow Analysis",
    records: "1,200,000",
    features: 38,
    description: "Network traffic flow dataset for anomaly detection in transportation infrastructure and smart city systems. Includes V2X communication patterns.",
    models: ["Decision Tree", "CNN", "LSTM"],
    accuracy: 93.8,
    source: "Smart City IoT Network",
    color: "cyber-amber",
  },
  {
    icon: Smartphone,
    name: "Phone Security Logs",
    records: "800,000",
    features: 28,
    description: "Mobile device security dataset capturing malware behavior, suspicious app activity, and network-based attacks on Android and iOS platforms.",
    models: ["MLP Classifier", "Random Forest", "Gradient Boosting"],
    accuracy: 95.1,
    source: "Mobile Threat Intelligence Lab",
    color: "cyber-purple",
  },
];

const modelComparison = [
  { model: "Decision Tree", accuracy: 96.4, precision: 95.8, recall: 96.1, f1: 95.9 },
  { model: "LDA", accuracy: 89.2, precision: 88.5, recall: 89.0, f1: 88.7 },
  { model: "MLP", accuracy: 94.7, precision: 94.2, recall: 94.5, f1: 94.3 },
  { model: "CNN", accuracy: 95.3, precision: 95.0, recall: 95.1, f1: 95.0 },
  { model: "Hybrid", accuracy: 97.1, precision: 96.8, recall: 97.0, f1: 96.9 },
];

const radarData = [
  { metric: "Accuracy", value: 97 },
  { metric: "Precision", value: 96 },
  { metric: "Recall", value: 97 },
  { metric: "F1-Score", value: 96 },
  { metric: "Speed", value: 88 },
  { metric: "Scalability", value: 92 },
];

const Datasets = () => {
  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 max-w-7xl mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold font-mono text-primary text-glow-green tracking-wider">
          DATASETS & MODELS
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Training datasets and ML model performance analytics
        </p>
      </motion.div>

      {/* Datasets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
        {datasets.map((ds, i) => (
          <motion.div
            key={ds.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-5"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg bg-muted text-${ds.color}`}>
                <ds.icon className="w-5 h-5" />
              </div>
              <div className="flex-1">
                <h3 className="font-mono text-sm font-bold text-foreground">{ds.name}</h3>
                <p className="text-xs text-muted-foreground font-mono">{ds.source}</p>
              </div>
              <span className={`text-lg font-bold font-mono text-${ds.color}`}>{ds.accuracy}%</span>
            </div>

            <p className="text-xs text-muted-foreground mb-3 leading-relaxed">{ds.description}</p>

            <div className="flex items-center gap-4 text-xs font-mono text-muted-foreground mb-3">
              <span className="flex items-center gap-1"><Database className="w-3 h-3" /> {ds.records} records</span>
              <span className="flex items-center gap-1"><BarChart3 className="w-3 h-3" /> {ds.features} features</span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ds.models.map((m) => (
                <span key={m} className="text-xs px-2 py-0.5 rounded bg-primary/5 text-primary/80 font-mono border border-primary/10 flex items-center gap-1">
                  <CheckCircle className="w-3 h-3" /> {m}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Model Comparison */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="glass-card p-5">
          <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-4">
            Model Performance Comparison
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={modelComparison} barGap={2}>
              <XAxis dataKey="model" stroke="hsl(215, 15%, 55%)" fontSize={11} fontFamily="JetBrains Mono" />
              <YAxis domain={[80, 100]} stroke="hsl(215, 15%, 55%)" fontSize={11} fontFamily="JetBrains Mono" />
              <Tooltip contentStyle={{ background: "hsl(220, 18%, 10%)", border: "1px solid hsl(220, 15%, 18%)", borderRadius: "8px", fontFamily: "JetBrains Mono", fontSize: "12px" }} />
              <Bar dataKey="accuracy" fill="hsl(142, 100%, 50%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="precision" fill="hsl(210, 80%, 60%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="f1" fill="hsl(38, 100%, 55%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <div className="flex gap-4 justify-center mt-2">
            <span className="text-xs font-mono flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyber-green" />Accuracy</span>
            <span className="text-xs font-mono flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyber-blue" />Precision</span>
            <span className="text-xs font-mono flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-cyber-amber" />F1-Score</span>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="glass-card p-5">
          <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-4">
            Hybrid Model Metrics
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(220, 15%, 18%)" />
              <PolarAngleAxis dataKey="metric" tick={{ fill: "hsl(215, 15%, 55%)", fontSize: 11, fontFamily: "JetBrains Mono" }} />
              <Radar dataKey="value" stroke="hsl(142, 100%, 50%)" fill="hsl(142, 100%, 50%)" fillOpacity={0.15} strokeWidth={2} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
};

export default Datasets;
