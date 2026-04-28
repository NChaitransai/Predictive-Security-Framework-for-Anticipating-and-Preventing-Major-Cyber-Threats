import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ThreatCategoryCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  severity: "critical" | "high" | "medium" | "low";
  detections: number;
  examples: string[];
}

const severityConfig = {
  critical: { label: "CRITICAL", className: "text-destructive border-destructive neon-border-red" },
  high: { label: "HIGH", className: "text-cyber-amber border-cyber-amber" },
  medium: { label: "MEDIUM", className: "text-secondary border-secondary neon-border-blue" },
  low: { label: "LOW", className: "text-primary border-primary neon-border" },
};

const ThreatCategoryCard = ({ title, description, icon, severity, detections, examples }: ThreatCategoryCardProps) => {
  const config = severityConfig[severity];
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.02 }}
      className={`glass-dark border rounded-lg p-6 ${config.className} scanline`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-3xl">{icon}</span>
        <div>
          <h3 className="font-display text-lg font-bold">{title}</h3>
          <span className={`text-xs uppercase tracking-widest font-bold ${config.className}`}>
            {config.label} SEVERITY
          </span>
        </div>
      </div>
      <p className="text-sm text-muted-foreground mb-4">{description}</p>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-muted-foreground uppercase tracking-wider">Detections</span>
        <span className="font-display font-bold text-lg">{detections.toLocaleString()}</span>
      </div>
      <div className="space-y-1">
        <span className="text-xs text-muted-foreground uppercase tracking-wider">Common Vectors:</span>
        {examples.map((ex, i) => (
          <div key={i} className="text-xs text-muted-foreground flex items-center gap-2">
            <span className="text-primary">▸</span> {ex}
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default ThreatCategoryCard;
