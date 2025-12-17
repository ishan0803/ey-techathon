import React from "react";
import { Radio } from "lucide-react";

export const IntelligenceTicker: React.FC = () => {
  return (
    <div className="h-8 bg-card border-t border-border flex items-center px-4 overflow-hidden shrink-0 z-40">
      <div className="flex items-center gap-2 pr-4 border-r border-border shrink-0 z-10 bg-card">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">Live Stream</span>
      </div>
      
      <div className="flex-1 overflow-hidden relative group">
        <div className="animate-ticker whitespace-nowrap flex items-center gap-8 text-[10px] text-muted-foreground/80 font-mono">
          <span>Processing 1,240 new patents from USPTO...</span>
          <span>•</span>
          <span>IQVIA Update: Cardiology script volume +2.4% WoW</span>
          <span>•</span>
          <span>ClinicalTrials.gov: 3 new Phase III failures detected in Competitor Pipeline</span>
          <span>•</span>
          <span>FDA Signal: New guidance on AI in drug discovery released 2m ago</span>
          <span>•</span>
          <span>Market Alert: Generic entrant filing for Indication B detected in India</span>
          <span>•</span>
          <span>Processing 1,240 new patents from USPTO...</span> 
        </div>
      </div>
      
      <div className="pl-4 border-l border-border shrink-0 z-10 bg-card flex items-center gap-2">
        <Radio className="w-3 h-3 text-primary" />
        <span className="text-[10px] font-semibold text-primary">Connected</span>
      </div>
    </div>
  );
};