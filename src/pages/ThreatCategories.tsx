import { motion } from "framer-motion";
import ThreatCategoryCard from "@/components/ThreatCategoryCard";
import { Fish, Bug, Link2, UserX, Brain, Wifi } from "lucide-react";

const categories = [
  {
    title: "Phishing Attacks",
    description: "Social engineering attacks that trick users into revealing sensitive data through deceptive emails, websites, or messages.",
    icon: <Fish className="w-8 h-8" />,
    severity: "critical" as const,
    detections: 4521,
    examples: ["Spear phishing emails", "Clone phishing", "Whaling attacks", "SMS phishing (Smishing)"],
  },
  {
    title: "AI-Powered Attacks",
    description: "Advanced threats using machine learning and AI to evade detection, generate deepfakes, and automate attack campaigns.",
    icon: <Brain className="w-8 h-8" />,
    severity: "critical" as const,
    detections: 1893,
    examples: ["Deepfake social engineering", "AI-generated malware", "Automated vulnerability scanning", "Adversarial ML attacks"],
  },
  {
    title: "Supply Chain Attacks",
    description: "Targeting third-party vendors and software dependencies to compromise downstream organizations and critical infrastructure.",
    icon: <Link2 className="w-8 h-8" />,
    severity: "high" as const,
    detections: 892,
    examples: ["Software dependency hijacking", "Firmware tampering", "Third-party data breaches", "Build system compromise"],
  },
  {
    title: "Malware & Ransomware",
    description: "Malicious software designed to damage, disrupt, or gain unauthorized access to systems, often demanding ransom payments.",
    icon: <Bug className="w-8 h-8" />,
    severity: "critical" as const,
    detections: 3214,
    examples: ["Ransomware encryption", "Trojan backdoors", "Worm propagation", "Fileless malware"],
  },
  {
    title: "Insider Threats",
    description: "Threats originating from within the organization — disgruntled employees, compromised accounts, or negligent users.",
    icon: <UserX className="w-8 h-8" />,
    severity: "high" as const,
    detections: 567,
    examples: ["Data exfiltration", "Privilege escalation", "Unauthorized access", "Credential sharing"],
  },
  {
    title: "Network Intrusion",
    description: "Unauthorized access to network infrastructure through DDoS, port scanning, man-in-the-middle, and protocol exploitation.",
    icon: <Wifi className="w-8 h-8" />,
    severity: "medium" as const,
    detections: 2156,
    examples: ["DDoS flood attacks", "Port scanning probes", "DNS poisoning", "ARP spoofing"],
  },
];

const ThreatCategories = () => {
  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="font-display text-2xl font-bold text-primary neon-glow mb-1">
          THREAT CATEGORIES
        </h1>
        <p className="text-xs text-muted-foreground uppercase tracking-widest">
          Classification of cyber attack vectors & detection patterns
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories.map((cat, i) => (
          <motion.div key={cat.title} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
            <ThreatCategoryCard {...cat} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ThreatCategories;
