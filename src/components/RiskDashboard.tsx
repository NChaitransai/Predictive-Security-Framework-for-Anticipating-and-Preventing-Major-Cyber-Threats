import React, { useEffect, useState } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const COLORS = ["#00C49F", "#FFBB28", "#FF8042", "#FF0000"];

const RiskDashboard = () => {
  const [stats, setStats] = useState<any[]>([]);
  const [error, setError] = useState(false);

  const fetchData = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/ml-predictions/logs");
      if (!res.ok) throw new Error("API Error");

      const result = await res.json();
      const logs = result.data || [];

      if (logs.length === 0) {
        // 🔥 Fallback demo data
        setStats([
          { name: "Low", value: 4 },
          { name: "Medium", value: 3 },
          { name: "High", value: 2 },
          { name: "Critical", value: 1 }
        ]);
        return;
      }

      const summary = [
        { name: "Low", value: logs.filter((t: any) => t.severity === "low").length },
        { name: "Medium", value: logs.filter((t: any) => t.severity === "medium").length },
        { name: "High", value: logs.filter((t: any) => t.severity === "high").length },
        { name: "Critical", value: logs.filter((t: any) => t.severity === "critical").length }
      ];

      setStats(summary);
    } catch (err) {
      console.error("RiskDashboard API error:", err);
      setError(true);

      // 🔥 Fallback if API fails
      setStats([
        { name: "Low", value: 5 },
        { name: "Medium", value: 4 },
        { name: "High", value: 3 },
        { name: "Critical", value: 2 }
      ]);
    }
  };

  useEffect(() => {
    fetchData();

    // 🔥 Real-time auto refresh every 5 seconds
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  if (stats.length === 0) {
    return <p className="text-muted-foreground text-sm">Loading risk analytics...</p>;
  }

  return (
    <div>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={stats}
            dataKey="value"
            cx="50%"
            cy="50%"
            outerRadius={100}
            label
          >
            {stats.map((entry, index) => (
              <Cell key={index} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>

      {error && (
        <p className="text-xs text-yellow-400 mt-2">
          Using demo data (backend not reachable)
        </p>
      )}
    </div>
  );
};

export default RiskDashboard;