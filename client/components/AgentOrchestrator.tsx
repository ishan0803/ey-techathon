import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Brain, 
  Database, 
  Globe, 
  FileText, 
  Activity, 
  CheckCircle2, 
  Loader2,
  Server
} from "lucide-react";

interface AgentStep {
  id: string;
  name: string;
  icon: React.ReactNode;
  status: "waiting" | "active" | "completed";
  message: string;
}

export const AgentOrchestrator: React.FC = () => {
  const [steps, setSteps] = useState<AgentStep[]>([
    { id: "master", name: "Master Orchestrator", icon: <Brain className="w-5 h-5" />, status: "active", message: "Decomposing strategic query..." },
    { id: "iqvia", name: "IQVIA Insights Agent", icon: <Database className="w-5 h-5" />, status: "waiting", message: "Querying market volume databases..." },
    { id: "patent", name: "Patent Landscape Agent", icon: <FileText className="w-5 h-5" />, status: "waiting", message: "Analyzing IP and expiry timelines..." },
    { id: "clinical", name: "Clinical Trials Agent", icon: <Activity className="w-5 h-5" />, status: "waiting", message: "Fetching pipeline data from ClinicalTrials.gov..." },
    { id: "web", name: "Web Intelligence Agent", icon: <Globe className="w-5 h-5" />, status: "waiting", message: "Synthesizing external news signals..." },
    { id: "synthesis", name: "Report Generator", icon: <Server className="w-5 h-5" />, status: "waiting", message: "Compiling final strategic assessment..." },
  ]);

  useEffect(() => {
    const sequence = async () => {
      // Simulate the agent orchestration flow
      const updateStatus = (index: number, status: "active" | "completed") => {
        setSteps(prev => prev.map((step, i) => i === index ? { ...step, status } : step));
      };

      // Master Agent thinking
      await new Promise(r => setTimeout(r, 800));
      updateStatus(0, "completed");
      updateStatus(1, "active"); // IQVIA starts

      await new Promise(r => setTimeout(r, 1200));
      updateStatus(1, "completed");
      updateStatus(2, "active"); // Patent starts
      updateStatus(3, "active"); // Clinical starts (parallel)

      await new Promise(r => setTimeout(r, 1500));
      updateStatus(2, "completed");
      updateStatus(3, "completed");
      updateStatus(4, "active"); // Web starts

      await new Promise(r => setTimeout(r, 1000));
      updateStatus(4, "completed");
      updateStatus(5, "active"); // Synthesis

      await new Promise(r => setTimeout(r, 800));
      // Done - parent component handles the unmount
    };

    sequence();
  }, []);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-secondary/5 p-8">
      <div className="w-full max-w-2xl bg-card border border-border rounded-xl shadow-2xl overflow-hidden">
        <div className="bg-primary/5 p-4 border-b border-border flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-mono text-sm font-semibold text-primary">AURA OS v2.4 Active</span>
          </div>
          <span className="text-xs text-muted-foreground font-mono">Process ID: #8X-992</span>
        </div>
        
        <div className="p-6 space-y-6">
          {steps.map((step, idx) => (
            <motion.div 
              key={step.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className={`flex items-center gap-4 p-3 rounded-lg border transition-all duration-300 ${
                step.status === "active" 
                  ? "bg-primary/5 border-primary/50 shadow-sm scale-[1.02]" 
                  : step.status === "completed"
                  ? "bg-secondary/20 border-border opacity-70"
                  : "border-transparent opacity-40"
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                step.status === "active" ? "bg-primary text-primary-foreground" : 
                step.status === "completed" ? "bg-green-500 text-white" : "bg-muted text-muted-foreground"
              }`}>
                {step.status === "active" ? <Loader2 className="w-5 h-5 animate-spin" /> : 
                 step.status === "completed" ? <CheckCircle2 className="w-5 h-5" /> : 
                 step.icon}
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className={`text-sm font-medium ${step.status === "active" ? "text-primary" : "text-foreground"}`}>
                    {step.name}
                  </h4>
                  {step.status === "active" && (
                    <span className="text-xs font-mono text-primary animate-pulse">Processing...</span>
                  )}
                </div>
                <p className="text-xs text-muted-foreground truncate">{step.message}</p>
              </div>
              
              {/* Data flow visualization lines */}
              {idx < steps.length - 1 && (
                <div className="absolute left-8 top-12 w-0.5 h-6 bg-border -z-10" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
      <p className="mt-6 text-sm text-muted-foreground font-mono animate-pulse">
        Orchestrating multi-agent workflow...
      </p>
    </div>
  );
};