import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WebSocketProvider } from "@/contexts/WebSocketContext";

// Pages
import Auth from "./pages/Auth";
import Datasets from "./pages/Datasets";
import History from "./pages/History";
import ThreatDetection from "./pages/ThreatDetection";
import AttackTypes from "./pages/AttackTypes";
import Dashboard from "@/pages/Dashboard";
import ThreatDetector from "@/pages/ThreatDetector";
import ThreatCategories from "@/pages/ThreatCategories";
import MLModels from "@/pages/MLModels";
import LiveMonitor from "@/pages/LiveMonitor";
import NotFound from "./pages/NotFound";

// Layout
import AppLayout from "@/components/AppLayout";

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />

        <WebSocketProvider>
          <BrowserRouter>
            <Routes>

              {/* ================= PUBLIC ROUTES ================= */}
              <Route path="/auth" element={<Auth />} />

              {/* ================= MAIN APP ROUTES ================= */}
              <Route
                path="/"
                element={<AppLayout />}
              >
                <Route index element={<Dashboard />} />

                {/* Feature Pages */}
                <Route path="datasets" element={<Datasets />} />
                <Route path="history" element={<History />} />
                <Route path="threat-detection" element={<ThreatDetection />} />
                <Route path="attack-types" element={<AttackTypes />} />
                <Route path="detect" element={<ThreatDetector />} />
                <Route path="threats" element={<ThreatCategories />} />
                <Route path="models" element={<MLModels />} />
                <Route path="monitor" element={<LiveMonitor />} />

              </Route>

              {/* ================= 404 ================= */}
              <Route path="*" element={<NotFound />} />

            </Routes>
          </BrowserRouter>
        </WebSocketProvider>

      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;