import { motion } from "framer-motion";
import { Fish, Bug, Anchor, Users, Brain, Zap } from "lucide-react";

const attacks = [
  {
    icon: Fish,
    name: "Phishing Attacks",
    color: "cyber-blue",
    borderColor: "border-cyber-blue/30",
    description: "Deceptive emails, websites, and messages designed to steal credentials and sensitive information.",
    methods: ["Spear Phishing", "Whaling", "Clone Phishing", "Vishing"],
    indicators: ["Suspicious URLs", "Urgent language", "Mismatched sender", "Grammar errors"],
    severity: "HIGH",
    frequency: "35% of all attacks",
  },
  {
    icon: Bug,
    name: "Malware",
    color: "cyber-red",
    borderColor: "border-cyber-red/30",
    description: "Malicious software including ransomware, trojans, worms, and spyware targeting supply chain systems.",
    methods: ["Ransomware", "Trojan Horses", "Worms", "Rootkits"],
    indicators: ["Unusual processes", "Network anomalies", "File encryption", "System slowdown"],
    severity: "CRITICAL",
    frequency: "25% of all attacks",
  },
  {
    icon: Anchor,
    name: "Supply Chain Attacks",
    color: "cyber-amber",
    borderColor: "border-cyber-amber/30",
    description: "Attacks targeting third-party vendors and software dependencies to compromise downstream systems.",
    methods: ["Software Supply Chain", "Hardware Tampering", "Vendor Compromise", "Dependency Hijacking"],
    indicators: ["Unexpected updates", "Modified packages", "New dependencies", "Changed checksums"],
    severity: "CRITICAL",
    frequency: "15% of all attacks",
  },
  {
    icon: Users,
    name: "Insider Threats",
    color: "cyber-purple",
    borderColor: "border-cyber-purple/30",
    description: "Threats from employees, contractors, or partners with authorized access to systems and data.",
    methods: ["Data Exfiltration", "Privilege Abuse", "Sabotage", "Credential Sharing"],
    indicators: ["Unusual access patterns", "Off-hours activity", "Large downloads", "Policy violations"],
    severity: "HIGH",
    frequency: "12% of all attacks",
  },
  {
    icon: Brain,
    name: "AI-Powered Attacks",
    color: "cyber-green",
    borderColor: "border-cyber-green/30",
    description: "Advanced attacks leveraging artificial intelligence for deepfakes, automated exploitation, and evasion.",
    methods: ["Deepfake Social Engineering", "Automated Vulnerability Scanning", "Adversarial ML", "AI-Generated Phishing"],
    indicators: ["Adaptive behavior", "Novel attack patterns", "Evasion of signatures", "Rapid mutation"],
    severity: "CRITICAL",
    frequency: "8% of all attacks",
  },
  {
    icon: Zap,
    name: "DDoS Attacks",
    color: "cyber-blue",
    borderColor: "border-cyber-blue/30",
    description: "Distributed denial-of-service attacks overwhelming supply chain infrastructure and services.",
    methods: ["Volumetric Floods", "Protocol Attacks", "Application Layer", "Amplification"],
    indicators: ["Traffic spikes", "Service degradation", "Unusual sources", "Pattern anomalies"],
    severity: "HIGH",
    frequency: "5% of all attacks",
  },
];

const severityStyles: Record<string, string> = {
  CRITICAL: "text-cyber-red",
  HIGH: "text-cyber-amber",
  MEDIUM: "text-cyber-blue",
};

const AttackTypes = () => {
  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 max-w-7xl mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
        <h1 className="text-3xl sm:text-4xl font-bold font-mono text-primary text-glow-green tracking-wider">
          ATTACK VECTORS
        </h1>
        <p className="text-muted-foreground mt-1 text-sm">
          Comprehensive threat classification for cyber supply chain security
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
        {attacks.map((attack, i) => (
          <motion.div
            key={attack.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`glass-card p-5 ${attack.borderColor} hover:border-opacity-60 transition-all duration-300 group`}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`p-2 rounded-lg bg-muted text-${attack.color}`}>
                <attack.icon className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-mono text-sm font-bold text-foreground">{attack.name}</h3>
                <span className={`text-xs font-mono ${severityStyles[attack.severity]}`}>
                  {attack.severity} • {attack.frequency}
                </span>
              </div>
            </div>

            <p className="text-xs text-muted-foreground mb-4 leading-relaxed">{attack.description}</p>

            <div className="mb-3">
              <p className="text-xs font-mono uppercase text-secondary tracking-wider mb-1.5">Attack Methods</p>
              <div className="flex flex-wrap gap-1.5">
                {attack.methods.map((m) => (
                  <span key={m} className="text-xs px-2 py-0.5 rounded bg-muted text-muted-foreground font-mono">
                    {m}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-mono uppercase text-secondary tracking-wider mb-1.5">Detection Indicators</p>
              <div className="flex flex-wrap gap-1.5">
                {attack.indicators.map((ind) => (
                  <span key={ind} className="text-xs px-2 py-0.5 rounded bg-primary/5 text-primary/80 font-mono border border-primary/10">
                    {ind}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default AttackTypes;
