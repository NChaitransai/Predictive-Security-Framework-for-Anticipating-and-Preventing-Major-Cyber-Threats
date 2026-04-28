import Sidebar from "./Sidebar";
import MatrixRain from "./MatrixRain";
import { Outlet } from "react-router-dom";

const AppLayout = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Background Animation */}
      <MatrixRain />

      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <main className="pt-12 lg:pt-0 lg:ml-56 relative z-10 p-4 lg:p-6 min-h-screen">
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;