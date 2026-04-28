import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Shield, Activity, Search, Database, Layers, Radio, Menu, X, LogOut } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const navItems = [
  { path: "/", label: "Dashboard", icon: Activity },
  { path: "/detect", label: "Threat Detector", icon: Search },
  { path: "/threats", label: "Threat Categories", icon: Shield },
  // { path: "/datasets", label: "Dataset Analysis", icon: Database },
  { path: "/models", label: "ML Models", icon: Layers },
  { path: "/monitor", label: "Live Monitor", icon: Radio },
];

const Sidebar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { signOut, user } = useAuth();

  const handleSignOut = async () => {
    await signOut();
  };

  const navContent = (
    <>
      <div className="p-4 border-b border-sidebar-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Shield className="w-6 h-6 text-primary" />
            <span className="font-display text-sm font-bold text-primary neon-glow">CYBERGUARD</span>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden text-muted-foreground hover:text-primary">
            <X className="w-5 h-5" />
          </button>
        </div>
        <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest">Threat Detection System</p>
      </div>

      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-md text-xs uppercase tracking-wider transition-all ${
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground neon-glow"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/50 hover:text-primary"
              }`}
            >
              <item.icon className="w-4 h-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-sidebar-border flex flex-col gap-4">
        <div className="flex items-center gap-2 text-xs">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse-green" />
          <span className="text-muted-foreground truncate">{user?.email || "System Online"}</span>
        </div>
        
        {user && (
          <button 
            onClick={handleSignOut}
            className="flex items-center gap-3 px-3 py-2 rounded-md text-xs uppercase tracking-wider text-cyber-red/80 hover:bg-cyber-red/10 hover:text-cyber-red transition-all w-full text-left"
          >
            <LogOut className="w-4 h-4" />
            Disconnect
          </button>
        )}
      </div>
    </>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 h-12 bg-sidebar border-b border-sidebar-border flex items-center px-4 gap-3">
        <button onClick={() => setMobileOpen(true)} className="text-primary">
          <Menu className="w-5 h-5" />
        </button>
        <Shield className="w-5 h-5 text-primary" />
        <span className="font-display text-xs font-bold text-primary neon-glow">CYBERGUARD</span>
      </div>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
      )}

      {/* Mobile drawer */}
      <aside
        className={`lg:hidden fixed left-0 top-0 h-full w-56 bg-sidebar border-r border-sidebar-border z-50 flex flex-col transition-transform duration-300 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {navContent}
      </aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed left-0 top-0 h-full w-56 bg-sidebar border-r border-sidebar-border z-50 flex-col">
        {navContent}
      </aside>
    </>
  );
};

export default Sidebar;
