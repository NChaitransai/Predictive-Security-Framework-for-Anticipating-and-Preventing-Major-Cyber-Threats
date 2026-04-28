import { motion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { useWebSocket } from "@/contexts/WebSocketContext";
import StatCard from "@/components/StatCard";
import LiveThreatFeed from "@/components/LiveThreatFeed";
import ThreatMap from "@/components/ThreatMap";
import RiskDashboard from "../components/RiskDashboard";
import CountUp from "react-countup";
import { Shield, AlertTriangle, Activity, Eye, Play, Square } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import LinkScanner from "@/components/LinkScanner";
import LocalRadar from "@/components/LocalRadar";
import LiveTelemetryChart from "@/components/LiveTelemetryChart";

const COLORS = ["#ff003c", "#00a31a", "#3b82f6", "#f59e0b", "#8b5cf6"];

import { Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 24 }
  }
};

const Dashboard = () => {
  const [totalThreats, setTotalThreats] = useState(0);
  const [blockedThreats, setBlockedThreats] = useState(0);
  const [aiDetections, setAiDetections] = useState(0);
  const [spikeAlert, setSpikeAlert] = useState(false);
  const [categories, setCategories] = useState<any[]>([]);

  const { liveThreats } = useWebSocket();

  const previousThreatCount = useRef(0);
  const alertAudio = useRef<HTMLAudioElement | null>(null);
  
  const [isSimulating, setIsSimulating] = useState(false);
  const simulationInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (simulationInterval.current) {
        clearInterval(simulationInterval.current);
      }
    };
  }, []);

  useEffect(() => {
    alertAudio.current = new Audio("/alert.wav");
  }, []);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const logRes = await fetch("http://localhost:5000/api/ml-predictions/logs");
        const logData = await logRes.json();
        const logs = logData.data || [];

        const currentCount = logs.length;
        const blocked = logs.filter((t: any) => t.status === "blocked").length;

        setTotalThreats(currentCount);
        setBlockedThreats(blocked);
        setAiDetections(currentCount);

        const difference = currentCount - previousThreatCount.current;

        if (difference >= 3) {
          setSpikeAlert(true);
          alertAudio.current?.play().catch(() => {});
          setTimeout(() => setSpikeAlert(false), 5000);
        }

        previousThreatCount.current = currentCount;

        const catRes = await fetch("http://localhost:5000/api/ml-predictions/categories");
        const catData = await catRes.json();
        setCategories(catData.data || []);

      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (liveThreats.length > 0) {
      setTotalThreats(prev => prev + 1);
      setAiDetections(prev => prev + 1);
      
      const newThreat = liveThreats[0];
      if (newThreat.status === 'blocked') {
        setBlockedThreats(prev => prev + 1);
      }
    }
  }, [liveThreats]);

  const simulateAttack = async () => {
    await fetch("http://localhost:5000/api/ml-predictions/simulate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        threatType: "DDoS Attack",
        severity: "critical",
        source_ip: "192.168.1.100",
        target_ip: "10.0.0.5"
      })
    });
  };

  const toggleSimulation = () => {
    if (isSimulating) {
      setIsSimulating(false);
      if (simulationInterval.current) {
        clearInterval(simulationInterval.current);
        simulationInterval.current = null;
      }
    } else {
      setIsSimulating(true);
      simulateAttack();
      simulationInterval.current = setInterval(simulateAttack, 3000);
    }
  };

  const exportCSV = () => {
    const csvRows = [
      ["Timestamp", "Source IP", "Target IP", "Threat Type", "Severity", "Action", "Confidence"],
      ...liveThreats.map(t => [
        t.timestamp, t.source_ip, t.target_ip, t.threat_type || 'N/A', t.severity || 'N/A', t.action_taken || 'N/A', t.confidence_score?.toString() || ''
      ])
    ];

    const csvData = csvRows.map(e => e.join(",")).join("\n");
    const blob = new Blob([csvData], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.setAttribute("hidden", "");
    a.setAttribute("href", url);
    a.setAttribute("download", "live_threats_export.csv");
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`space-y-6 transition-all duration-500 pb-12 ${
        spikeAlert ? "animate-pulse border-2 border-red-500 bg-red-900/10" : ""
      }`}
    >
      {/* Spike Alert */}
      {spikeAlert && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-cyber-red/20 border border-cyber-red text-white p-4 rounded-lg text-center font-bold shadow-[0_0_30px_rgba(255,0,0,0.5)] flex items-center justify-center gap-3 backdrop-blur-md"
        >
          <AlertTriangle className="animate-pulse text-cyber-red" />
          <span className="tracking-widest neon-glow-red">CRITICAL THREAT SPIKE DETECTED</span>
          <AlertTriangle className="animate-pulse text-cyber-red" />
        </motion.div>
      )}

      {/* Header */}
      <motion.div variants={itemVariants} className="flex justify-between items-center glass-panel p-4 rounded-xl border border-cyber-blue/20">
        <div>
          <h1 className="text-3xl font-display font-black tracking-wider text-white neon-glow">
            NEURAL<span className="text-cyber-blue">DEFENSE</span>
          </h1>
          <p className="text-xs text-cyber-blue font-mono mt-1 opacity-80 uppercase tracking-widest">Global Intelligence Dashboard</p>
        </div>
        <div className="space-x-4 flex">
          <button
            onClick={exportCSV}
            className="hidden sm:flex items-center gap-2 bg-black/40 hover:bg-black/60 text-white border border-cyber-blue/30 px-4 py-2 rounded-lg transition-all font-mono text-xs uppercase"
          >
            Export Intel
          </button>
          <button
            onClick={toggleSimulation}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all shadow-[0_0_15px_rgba(255,0,0,0.2)] hover:shadow-[0_0_25px_rgba(255,0,0,0.4)] font-mono text-xs font-bold uppercase ${
              isSimulating
                ? "bg-cyber-red text-white border border-cyber-red animate-pulse"
                : "bg-cyber-red/20 hover:bg-cyber-red/40 text-cyber-red border border-cyber-red"
            }`}
          >
            {isSimulating ? <Square className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isSimulating ? "Stop Simulation" : "Simulate Attack"}
          </button>
        </div>
      </motion.div>

      {/* Live Counters */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Threats" value={<CountUp end={totalThreats} />} icon={<AlertTriangle />} variant="red" />
        <StatCard title="Blocked" value={<CountUp end={blockedThreats} />} icon={<Shield />} variant="green" />
        <StatCard title="Active Scans" value={<CountUp end={8} />} icon={<Activity />} variant="blue" />
        <StatCard title="AI Detections" value={<CountUp end={aiDetections} />} icon={<Eye />} variant="purple" />
      </motion.div>

      {/* Innovative Features Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-[400px]">
          <LiveTelemetryChart />
        </div>
        <div className="lg:col-span-1 flex flex-col justify-center">
          <LinkScanner />
        </div>
      </motion.div>

      {/* Radar Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="glass-panel rounded-xl overflow-hidden border border-cyber-blue/20 lg:col-span-2">
          <div className="p-4 border-b border-cyber-blue/20 bg-black/40">
            <h3 className="text-sm font-display font-bold uppercase text-cyber-blue tracking-widest flex items-center gap-2">
              <Activity className="w-4 h-4 animate-pulse" />
              Global Threat Radar
            </h3>
          </div>
          <div className="p-1">
            <ThreatMap />
          </div>
        </div>
        
        <div className="lg:col-span-1">
          <LocalRadar />
        </div>
      </motion.div>

      {/* Charts Row */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="glass-panel border-cyber-blue/20 rounded-xl p-5 relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 group-hover:bg-primary/10 transition-colors" />
          <h3 className="text-sm uppercase font-display font-bold tracking-widest text-primary mb-6 flex items-center gap-2">
            <PieChart className="w-4 h-4" /> Threat Vectors
          </h3>

          {categories.length === 0 ? (
            <div className="h-[250px] flex items-center justify-center font-mono text-xs text-gray-500 border border-dashed border-gray-700 rounded-lg">
              [ Awaiting Vector Data ]
            </div>
          ) : (
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={categories}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={5}
                  stroke="none"
                >
                  {categories.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} className="hover:opacity-80 transition-opacity" />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', border: '1px solid #3b82f6', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff', fontFamily: 'monospace' }}
                />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>

        <div className="glass-panel border-cyber-blue/20 rounded-xl p-5 relative">
          <h3 className="text-sm uppercase font-display font-bold tracking-widest text-cyber-purple mb-6 flex items-center gap-2">
            <Eye className="w-4 h-4" /> ML Risk Evaluation
          </h3>
          <RiskDashboard />
        </div>
      </motion.div>

      {/* Live Hacker Terminal Feed */}
      <motion.div variants={itemVariants}>
        <LiveThreatFeed />
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;