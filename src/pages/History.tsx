import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Clock, Shield, AlertTriangle, Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { toast } from "@/components/ui/sonner";

interface Analysis {
  id: string;
  input_features: any;
  prediction: string;
  risk_level: string;
  confidence: number;
  is_attack: boolean;
  ai_analysis: string | null;
  created_at: string;
}

const History = () => {
  const { user } = useAuth();
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) return;
    const fetchAnalyses = async () => {
      const { data, error } = await supabase
        .from("threat_analyses")
        .select("*")
        .order("created_at", { ascending: false });
      if (error) {
        toast.error("Failed to load history");
      } else {
        setAnalyses(data || []);
      }
      setLoading(false);
    };
    fetchAnalyses();
  }, [user]);

  const handleDelete = async (id: string) => {
    const { error } = await supabase.from("threat_analyses").delete().eq("id", id);
    if (error) {
      toast.error("Failed to delete");
    } else {
      setAnalyses((prev) => prev.filter((a) => a.id !== id));
      toast.success("Analysis deleted");
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen pt-20 pb-10 px-4 flex items-center justify-center relative z-10">
        <div className="glass-card p-8 text-center border-primary/20">
          <Shield className="w-12 h-12 text-primary mx-auto mb-4" />
          <p className="font-mono text-muted-foreground">Login to view your analysis history.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4 sm:px-6 max-w-4xl mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-8 h-8 text-primary text-glow-green" />
          <h1 className="font-mono text-2xl font-bold text-primary text-glow-green uppercase tracking-widest">
            Analysis History
          </h1>
        </div>

        {loading ? (
          <div className="text-center py-12 text-muted-foreground font-mono">Loading...</div>
        ) : analyses.length === 0 ? (
          <div className="glass-card p-8 text-center border-primary/20">
            <p className="font-mono text-muted-foreground">No analyses yet. Run a threat detection scan first.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {analyses.map((a) => (
              <motion.div
                key={a.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`glass-card p-5 border ${a.is_attack ? "border-destructive/30" : "border-primary/20"}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    {a.is_attack ? (
                      <AlertTriangle className="w-5 h-5 text-destructive" />
                    ) : (
                      <Shield className="w-5 h-5 text-primary" />
                    )}
                    <h3 className={`font-mono font-bold text-sm uppercase ${a.is_attack ? "text-destructive" : "text-primary"}`}>
                      {a.prediction}
                    </h3>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-mono text-muted-foreground">
                      {new Date(a.created_at).toLocaleString()}
                    </span>
                    <button onClick={() => handleDelete(a.id)} className="text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="mt-3 flex gap-4 text-xs font-mono">
                  <span className={a.is_attack ? "text-destructive" : "text-primary"}>
                    Risk: {a.risk_level}
                  </span>
                  <span className="text-muted-foreground">
                    Confidence: {a.confidence}%
                  </span>
                </div>

                {a.ai_analysis && (
                  <div className="mt-3 p-3 rounded-lg bg-muted/50 border border-border">
                    <p className="text-xs font-mono uppercase text-secondary mb-1">AI Analysis</p>
                    <p className="text-sm text-foreground/80 whitespace-pre-wrap">{a.ai_analysis}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default History;
