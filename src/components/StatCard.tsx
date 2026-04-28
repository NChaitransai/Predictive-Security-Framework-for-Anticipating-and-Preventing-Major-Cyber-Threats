import { ReactNode } from "react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string | number | ReactNode;
  icon: ReactNode;
  variant?: "green" | "red" | "blue" | "amber" | "purple";
  subtitle?: string;
}

const variantClasses = {
  green: "border-primary neon-border text-primary",
  red: "border-destructive neon-border-red text-destructive",
  blue: "border-secondary neon-border-blue text-secondary",
  amber: "border-cyber-amber text-cyber-amber",
  purple: "border-cyber-purple text-cyber-purple",
};

const StatCard = ({ title, value, icon, variant = "green", subtitle }: StatCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className={`glass-panel rounded-xl p-5 border cursor-pointer overflow-hidden relative group ${variantClasses[variant]}`}
    >
      {/* Background radial glow on hover */}
      <div className="absolute inset-0 bg-current opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs uppercase tracking-widest text-muted-foreground">{title}</span>
        <span className="text-2xl">{icon}</span>
      </div>
      <div className="font-display text-3xl font-bold">{value}</div>
      {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
    </motion.div>
  );
};

export default StatCard;
