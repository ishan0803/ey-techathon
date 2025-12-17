import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { 
  Zap, Settings, LogOut, History, MonitorPlay, Download, 
  LayoutGrid, Trash2, Clock, Search, ChevronRight, Command,
  Share2, Sliders, RefreshCw
} from "lucide-react";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { 
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription 
} from "@/components/ui/dialog";
import { Query, HistoryEntry, Report } from "@shared/types";
import { generateExtendedReport } from "@/lib/extended-agent-simulator";
import { ReportRenderer } from "@/components/ReportRenderer";
import { exportReportToPDF } from "@/lib/pdf-export";
import { useLocalStorage } from "@/hooks/use-local-storage";
import { useAuth } from "@/lib/auth-context";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { PresentationMode } from "@/components/PresentationMode";
import { IntelligenceTicker } from "@/components/IntelligenceTicker";
import { SimulationPanel, SimulationState } from "@/components/SimulationPanel";

const Workspace: React.FC = () => {
  const { signOut, user } = useAuth();
  const navigate = useNavigate();
  
  // --- AUTH PROTECTION ---
  useEffect(() => {
    if (!user) navigate("/");
  }, [user, navigate]);

  // --- STATE ---
  const [queryInput, setQueryInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<any>("market");
  const [currentReport, setCurrentReport] = useState<Report | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [auditMode, setAuditMode] = useState(false);
  const [isPresentationOpen, setIsPresentationOpen] = useState(false);
  
  // History
  const [history, setHistory] = useLocalStorage<HistoryEntry[]>("aura_history", []);
  
  // Explanation Dialog
  const [explanationOpen, setExplanationOpen] = useState(false);
  const [explanationContent, setExplanationContent] = useState<{title: string, content: string} | null>(null);
  
  // Simulation Panel State
  const [isSimOpen, setIsSimOpen] = useState(false);
  const [simState, setSimState] = useState<SimulationState>({
    marketGrowth: 1.0,
    competitorImpact: 0.0,
    pricingPressure: 1.0,
  });

  // --- HANDLERS ---
  const generateNewReport = async (query: string) => {
    if (!query.trim()) return;
    setIsGenerating(true);
    setCurrentReport(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 3000));
      
      const newQuery: Query = {
        id: `query-${Date.now()}`,
        text: query,
        timestamp: Date.now(),
        category: selectedCategory,
        userId: user?.id || "demo-user",
      };

      const report = generateExtendedReport(newQuery, "Oncology");
      setCurrentReport(report);
      
      setHistory(prev => [{ 
        id: `h-${Date.now()}`, 
        query, 
        report, 
        timestamp: Date.now(), 
        starred: false 
      }, ...prev]);
      
      setQueryInput("");
    } catch (e) {
      console.error(e);
      toast({ title: "Generation Error", description: "Agent swarm failed to converge.", variant: "destructive" });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExplainRequest = (context: string, type: "section" | "chart" | "insight") => {
    setExplanationContent({
      title: "Agent Insight",
      content: `AURA Analysis of ${type}: "${context}"\n\nTrend: Positive Momentum (Confidence: 85%)\n\nKey Takeaway: The data indicates a strong shift in market dynamics favorable to the current strategy.`
    });
    setExplanationOpen(true);
  };

  return (
    <div className="h-screen w-screen bg-background text-foreground flex overflow-hidden font-sans selection:bg-primary/30 relative">
      
      {/* --- CINEMATIC BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            transform: 'perspective(1000px) rotateX(60deg) translateY(100px) scale(2)',
            transformOrigin: 'center 80%',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 40%, transparent 90%)'
          }}
        />
      </div>

      {/* --- FLOATING SIDEBAR --- */}
      <div className="w-[420px] p-6 flex flex-col gap-6 shrink-0 z-20 relative">
        <div className="flex items-center gap-3 px-2">
          <Logo className="w-12 h-12" />
          <div>
            <h1 className="font-bold text-lg tracking-tight leading-none">AURA</h1>
            <p className="text-[10px] text-muted-foreground font-mono tracking-widest uppercase">Enterprise OS</p>
          </div>
        </div>

        {/* Input Card */}
        <div className="glass-panel rounded-2xl p-1 shadow-2xl flex flex-col gap-2 border-primary/10">
          <div className="p-4 space-y-4">
             <div className="flex items-center justify-between">
                <label className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex gap-2 items-center">
                   <Command className="w-3 h-3" /> Strategic Command
                </label>
                {isGenerating && <span className="text-[10px] text-primary animate-pulse font-mono">PROCESSING...</span>}
             </div>
             
             <div className="relative">
                <textarea
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) generateNewReport(queryInput); }}
                  placeholder="Enter strategic hypothesis..."
                  className="w-full h-32 bg-black/40 border border-white/5 rounded-xl p-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none transition-all placeholder:text-muted-foreground/50 shadow-inner"
                  disabled={isGenerating}
                />
                <Button 
                  size="icon" 
                  onClick={() => generateNewReport(queryInput)}
                  disabled={isGenerating || !queryInput.trim()}
                  className="absolute bottom-3 right-3 h-8 w-8 rounded-lg bg-primary text-black hover:bg-primary/90 shadow-[0_0_10px_rgba(255,230,0,0.4)]"
                >
                  <Zap className="w-4 h-4" />
                </Button>
             </div>

             <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {(["market", "clinical", "patent", "competitor"] as const).map(cat => (
                   <button
                     key={cat}
                     onClick={() => setSelectedCategory(cat)}
                     className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider border transition-all whitespace-nowrap ${
                        selectedCategory === cat 
                        ? "bg-primary/20 border-primary/50 text-primary shadow-[0_0_10px_rgba(255,230,0,0.1)]" 
                        : "bg-white/5 border-transparent text-muted-foreground hover:bg-white/10"
                     }`}
                   >
                     {cat}
                   </button>
                ))}
             </div>
          </div>
        </div>

        {/* History Stack */}
        <div className="flex-1 min-h-0 glass-panel rounded-2xl p-4 flex flex-col gap-3 shadow-2xl">
           <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider flex gap-2 items-center">
                 <History className="w-3 h-3" /> Recent Intel
              </span>
              {history.length > 0 && (
                <button 
                  onClick={() => setHistory([])}
                  className="text-[10px] text-muted-foreground hover:text-red-400 transition-colors"
                >
                  Clear All
                </button>
              )}
           </div>
           
           <div className="flex-1 overflow-y-auto space-y-2 pr-2 custom-scrollbar">
              {history.map(entry => (
                 <div 
                   key={entry.id} 
                   onClick={() => setCurrentReport(entry.report)}
                   className={`group p-3 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                      currentReport?.id === entry.report.id 
                      ? "bg-primary/10 border-primary/30" 
                      : "bg-black/20 border-white/5 hover:border-white/10 hover:bg-white/5"
                   }`}
                 >
                    <div className="flex justify-between items-start mb-1">
                       <span className={`text-[10px] font-mono uppercase px-1.5 py-0.5 rounded ${currentReport?.id === entry.report.id ? "bg-primary text-black" : "bg-white/10 text-muted-foreground"}`}>
                          {entry.report.query.category}
                       </span>
                       <span className="text-[10px] text-muted-foreground">{new Date(entry.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}</span>
                    </div>
                    <p className={`text-xs line-clamp-2 leading-relaxed ${currentReport?.id === entry.report.id ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"}`}>
                       {entry.query}
                    </p>
                 </div>
              ))}
           </div>
        </div>

        {/* User Menu */}
        <div className="glass-panel rounded-xl p-3 flex items-center justify-between">
           <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-700 to-zinc-900 border border-white/10 shadow-inner" />
              <div className="text-xs">
                 <div className="font-bold">Head of Strategy</div>
                 <div className="text-[10px] text-muted-foreground flex items-center gap-1">
                   <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" /> Online
                 </div>
              </div>
           </div>
           
           <div className="flex gap-1">
             <Button variant="ghost" size="icon" className="h-8 w-8 hover:bg-white/10">
                <Settings className="w-4 h-4" />
             </Button>
             <Button variant="ghost" size="icon" onClick={signOut} className="h-8 w-8 hover:bg-red-500/10 hover:text-red-500">
                <LogOut className="w-4 h-4" />
             </Button>
           </div>
        </div>
      </div>

      {/* --- MAIN STAGE --- */}
      <div className="flex-1 p-6 pl-0 flex flex-col overflow-hidden relative z-10">
        <div className="glass-panel w-full h-full rounded-2xl flex flex-col relative overflow-hidden border border-white/10 shadow-2xl bg-black/40">
           
           {/* Top Bar */}
           <div className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-black/20 shrink-0">
              <div className="flex items-center gap-4">
                 {currentReport ? (
                    <div className="flex items-center gap-2 text-sm text-muted-foreground animate-in fade-in slide-in-from-left-4">
                       <LayoutGrid className="w-4 h-4" />
                       <ChevronRight className="w-3 h-3" />
                       <span className="text-foreground font-medium">{currentReport.title}</span>
                       <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold border border-primary/20">CONFIDENTIAL</span>
                    </div>
                 ) : (
                    <span className="text-sm text-muted-foreground font-mono">AWAITING INPUT...</span>
                 )}
              </div>
              
              <div className="flex items-center gap-2">
                 {currentReport && (
                    <>
                       <Button 
                         size="sm" 
                         variant="ghost" 
                         onClick={() => setIsSimOpen(!isSimOpen)}
                         className={`h-9 text-xs gap-2 border transition-all ${isSimOpen ? 'bg-primary/20 border-primary text-primary' : 'border-transparent hover:bg-white/5'}`}
                       >
                          <Sliders className="w-3 h-3" /> Simulator
                       </Button>

                       <div className="h-4 w-px bg-white/10 mx-1" />

                       <Button size="sm" variant="ghost" className="h-9 text-xs gap-2 hover:bg-white/5" onClick={() => setIsPresentationOpen(true)}>
                          <MonitorPlay className="w-3 h-3" /> Present
                       </Button>
                       <Button size="sm" variant="ghost" className="h-9 text-xs gap-2 hover:bg-white/5" onClick={() => exportReportToPDF(currentReport, "report-view-container")}>
                          <Download className="w-3 h-3" /> Export
                       </Button>
                    </>
                 )}
                 <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setAuditMode(!auditMode)}
                    className={`ml-2 h-9 text-xs gap-2 border ${auditMode ? "border-red-500/50 text-red-400 bg-red-500/10" : "border-transparent text-muted-foreground"}`}
                  >
                    {auditMode ? "AUDIT ACTIVE" : "Audit Mode"}
                  </Button>
              </div>
           </div>

           {/* Content Area */}
           <div className="flex-1 overflow-hidden relative bg-gradient-to-b from-transparent to-black/30">
              {currentReport ? (
                 <div className="h-full overflow-y-auto custom-scrollbar p-8">
                    <ReportRenderer 
                      report={currentReport} 
                      auditMode={auditMode} 
                      simState={simState} // PASS SIMULATION STATE HERE
                      onExplain={(insight) => handleExplainRequest(insight.content, "insight")} 
                      onAskSpecific={(context, type) => handleExplainRequest(context, type)} 
                    />
                 </div>
              ) : isGenerating ? (
                 <div className="h-full flex flex-col items-center justify-center">
                    <div className="w-32 h-32 relative">
                       <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-[spin_3s_linear_infinite]" />
                       <div className="absolute inset-3 border-4 border-primary/40 rounded-full animate-[spin_2s_linear_infinite_reverse]" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <Zap className="w-10 h-10 text-primary animate-pulse" />
                       </div>
                    </div>
                    <h2 className="mt-10 text-2xl font-bold tracking-tight text-white">Synthesizing Intelligence</h2>
                    <div className="flex flex-col gap-1 mt-4 text-center">
                      <p className="text-sm text-primary font-mono animate-pulse">CONNECTING TO IQVIA DATASTREAM...</p>
                    </div>
                 </div>
              ) : (
                 <div className="h-full flex flex-col items-center justify-center text-center p-12">
                    <div className="w-24 h-24 bg-white/5 rounded-3xl flex items-center justify-center mb-8 border border-white/10 rotate-12 shadow-2xl">
                       <LayoutGrid className="w-12 h-12 text-primary opacity-90" />
                    </div>
                    <h2 className="text-4xl font-bold tracking-tight mb-3 text-white">Ready for Analysis</h2>
                    <p className="text-lg text-muted-foreground max-w-lg font-light leading-relaxed">
                       Select a strategic domain or enter a custom hypothesis to begin the agentic workflow.
                    </p>
                    {/* DELETED EXAMPLE QUERIES HERE AS REQUESTED */}
                 </div>
              )}
           </div>

           {/* Bottom Ticker */}
           <IntelligenceTicker />

           {/* Simulation Panel Overlay */}
           {currentReport && !auditMode && (
             <SimulationPanel 
               isOpen={isSimOpen} 
               onToggle={() => setIsSimOpen(!isSimOpen)}
               state={simState}
               onChange={setSimState}
               onReset={() => setSimState({ marketGrowth: 1.0, competitorImpact: 0.0, pricingPressure: 1.0 })}
             />
           )}

        </div>
      </div>

      {/* --- OVERLAYS --- */}
      <Dialog open={explanationOpen} onOpenChange={setExplanationOpen}>
        <DialogContent className="sm:max-w-[500px] bg-zinc-950/95 border-white/10 text-white backdrop-blur-xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-primary">
               <Zap className="w-4 h-4" />
               {explanationContent?.title}
            </DialogTitle>
            <DialogDescription className="pt-4 text-sm leading-relaxed whitespace-pre-wrap text-zinc-300 font-light">
              {explanationContent?.content}
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-white/5">
            <Button variant="ghost" onClick={() => setExplanationOpen(false)} className="hover:bg-white/10">Close</Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Presentation Mode */}
      {currentReport && (
        <PresentationMode 
          report={currentReport} 
          isOpen={isPresentationOpen} 
          onClose={() => setIsPresentationOpen(false)} 
        />
      )}
    </div>
  );
};

export default Workspace;