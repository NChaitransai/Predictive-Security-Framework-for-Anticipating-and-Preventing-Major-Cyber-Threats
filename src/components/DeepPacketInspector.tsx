import React from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";

interface DeepPacketInspectorProps {
  threat: any | null;
  isOpen: boolean;
  onClose: () => void;
}

export const DeepPacketInspector = ({ threat, isOpen, onClose }: DeepPacketInspectorProps) => {
  if (!threat) return null;

  const hexDump = Array.from({ length: 8 }).map(() => 
    Array.from({ length: 8 }).map(() => Math.floor(Math.random() * 256).toString(16).padStart(2, '0')).join(' ')
  ).join('\n');

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent className="glass-dark border-l-primary/20 w-[400px] sm:w-[540px] overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-destructive text-xl flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-destructive animate-pulse" />
            Threat Diagnostics
          </SheetTitle>
          <SheetDescription>
            Deep Packet Inspection & ML Analysis
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6">
          {/* Main Info */}
          <div className="p-4 bg-background/50 rounded-lg border border-primary/10">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-muted-foreground block text-xs uppercase">Type</span>
                <span className="font-bold">{threat.threat_type || threat.threatType || "Unknown"}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase">Severity</span>
                <Badge variant={threat.severity === 'critical' ? 'destructive' : 'default'} className="uppercase">
                  {threat.severity}
                </Badge>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase">Source IP</span>
                <span className="font-mono text-cyber-blue">{threat.source_ip}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase">Target IP</span>
                <span className="font-mono">{threat.target_ip}</span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase">AI Confidence</span>
                <span className="text-cyber-green font-bold">
                  {threat.confidence_score ? (threat.confidence_score * 100).toFixed(1) + "%" : "N/A"}
                </span>
              </div>
              <div>
                <span className="text-muted-foreground block text-xs uppercase">Action Taken</span>
                <span className="text-cyber-amber">{threat.action_taken || threat.status}</span>
              </div>
            </div>
          </div>

          {/* AI Metrics Breakdown */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Model Heuristics</h4>
            <div className="space-y-3">
              {[
                { label: 'Payload Entropy', val: 0.89 },
                { label: 'Connection Rate Anomalies', val: 0.94 },
                { label: 'Geographic Risk', val: 0.76 }
              ].map((h, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span>{h.label}</span>
                    <span className="text-cyber-purple">{h.val}</span>
                  </div>
                  <div className="h-1.5 w-full bg-secondary rounded-full overflow-hidden">
                    <div className="h-full bg-primary" style={{ width: `${h.val * 100}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Simulated Hex Dump */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Raw Packet Trace (Snippet)</h4>
            <pre className="p-3 bg-black/50 border border-primary/20 rounded-md font-mono text-[10px] text-muted-foreground overflow-x-auto">
              <code>{hexDump}</code>
            </pre>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
};
