import { motion } from "framer-motion";
import { Layers, GitBranch, Brain, Network, TreePine } from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip } from "recharts";

const models = [
  {
    name: "Decision Tree Classifier",
    icon: <TreePine className="w-6 h-6" />,
    accuracy: 96.4, precision: 95.8, recall: 96.1, f1: 95.9,
    description: "Fast, interpretable classifier using feature splits. Trained on UNSW-NB15 with 42 features. Handles both binary and multi-class attack detection.",
    strengths: ["Fast inference", "Highly interpretable", "Low compute requirements"],
    color: "#00a31a",
  },
  {
    name: "LDA + MLP Hybrid",
    icon: <Brain className="w-6 h-6" />,
    accuracy: 97.8, precision: 97.2, recall: 97.5, f1: 97.3,
    description: "Linear Discriminant Analysis reduces dimensionality before passing to Multi-Layer Perceptron. Combines linear separation with deep learning.",
    strengths: ["Dimensionality reduction", "Non-linear patterns", "High accuracy"],
    color: "#3b82f6",
  },
  {
    name: "CNN Deep Network",
    icon: <Network className="w-6 h-6" />,
    accuracy: 95.2, precision: 94.8, recall: 95.0, f1: 94.9,
    description: "Convolutional Neural Network treating network features as spatial data. Captures local feature correlations and patterns.",
    strengths: ["Feature auto-extraction", "Spatial pattern detection", "Scalable"],
    color: "#8b5cf6",
  },
  {
    name: "Ensemble Hybrid Model",
    icon: <GitBranch className="w-6 h-6" />,
    accuracy: 98.1, precision: 97.8, recall: 98.0, f1: 97.9,
    description: "Combines Decision Tree, LDA+MLP, and CNN predictions using weighted voting. Maximizes detection rate while minimizing false positives.",
    strengths: ["Highest accuracy", "Robust to noise", "Multi-model consensus"],
    color: "#f59e0b",
  },
];

const radarData = [
  { metric: "Accuracy", DT: 96.4, Hybrid: 97.8, CNN: 95.2, Ensemble: 98.1 },
  { metric: "Precision", DT: 95.8, Hybrid: 97.2, CNN: 94.8, Ensemble: 97.8 },
  { metric: "Recall", DT: 96.1, Hybrid: 97.5, CNN: 95.0, Ensemble: 98.0 },
  { metric: "F1 Score", DT: 95.9, Hybrid: 97.3, CNN: 94.9, Ensemble: 97.9 },
  { metric: "Speed", DT: 99, Hybrid: 88, CNN: 75, Ensemble: 70 },
  { metric: "Robustness", DT: 85, Hybrid: 92, CNN: 90, Ensemble: 97 },
];

const MLModels = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-2xl font-bold text-primary neon-glow mb-1">ML MODEL ARCHITECTURES</h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          Predictive analytics models — performance metrics & comparison
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {models.map((m, i) => (
          <motion.div key={m.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
            className="glass-dark border rounded-lg p-5 scanline" style={{ borderColor: m.color, boxShadow: `0 0 15px ${m.color}30` }}>
            <div className="flex items-center gap-3 mb-3">
              <span style={{ color: m.color }}>{m.icon}</span>
              <h3 className="font-display text-sm font-bold" style={{ color: m.color }}>{m.name}</h3>
            </div>
            <p className="text-xs text-muted-foreground mb-4">{m.description}</p>
            <div className="grid grid-cols-4 gap-2 mb-4">
              {[
                { label: "Accuracy", val: m.accuracy },
                { label: "Precision", val: m.precision },
                { label: "Recall", val: m.recall },
                { label: "F1", val: m.f1 },
              ].map((metric) => (
                <div key={metric.label} className="bg-background/40 rounded p-2 text-center">
                  <p className="text-[9px] text-muted-foreground uppercase">{metric.label}</p>
                  <p className="font-display font-bold text-sm" style={{ color: m.color }}>{metric.val}%</p>
                </div>
              ))}
            </div>
            <div>
              <p className="text-[10px] text-muted-foreground uppercase mb-1">Strengths:</p>
              {m.strengths.map((s) => (
                <div key={s} className="text-xs text-muted-foreground flex items-center gap-1.5">
                  <span style={{ color: m.color }}>▸</span> {s}
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="glass-dark border border-primary rounded-lg neon-border p-5">
        <h3 className="font-display text-sm uppercase tracking-widest text-primary mb-4">Model Performance Radar</h3>
        <ResponsiveContainer width="100%" height={350}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="hsl(220 15% 20%)" />
            <PolarAngleAxis dataKey="metric" tick={{ fill: "#6b7280", fontSize: 11 }} />
            <PolarRadiusAxis domain={[60, 100]} tick={{ fill: "#6b7280", fontSize: 9 }} />
            <Radar name="Decision Tree" dataKey="DT" stroke="#00a31a" fill="#00a31a" fillOpacity={0.1} />
            <Radar name="LDA+MLP" dataKey="Hybrid" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} />
            <Radar name="CNN" dataKey="CNN" stroke="#8b5cf6" fill="#8b5cf6" fillOpacity={0.1} />
            <Radar name="Ensemble" dataKey="Ensemble" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.1} />
            <Tooltip contentStyle={{ background: "hsl(220 18% 10%)", border: "1px solid hsl(135 40% 20%)", color: "#e6edf3", fontSize: 12 }} />
          </RadarChart>
        </ResponsiveContainer>
        <div className="flex justify-center gap-6 mt-2">
          {models.map((m) => (
            <div key={m.name} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
              <span className="w-2 h-2 rounded-full" style={{ background: m.color }} />
              {m.name.split(" ")[0]}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default MLModels;
