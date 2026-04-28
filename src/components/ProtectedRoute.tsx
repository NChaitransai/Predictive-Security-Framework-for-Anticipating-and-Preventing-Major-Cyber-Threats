import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";

export const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0a0f18] flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-cyber-blue/5 animate-pulse" />
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
          className="relative z-10 flex flex-col items-center gap-4"
        >
          <ShieldAlert className="w-16 h-16 text-cyber-blue neon-glow" />
          <h2 className="font-display font-bold text-xl tracking-widest text-white uppercase">
            Verifying Clearance...
          </h2>
        </motion.div>
      </div>
    );
  }

  if (!user) {
    // Redirect them to the /auth page, but save the current location they were trying to go to
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
