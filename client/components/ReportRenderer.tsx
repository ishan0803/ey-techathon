import React, { useState, useMemo } from "react";
import { Report, InsightBlock, Chart } from "@shared/types";
import { ExecutiveLineChart } from "./charts/LineChart";
import { ExecutiveBarChart } from "./charts/BarChart";
import { ExecutiveAreaChart } from "./charts/AreaChart";
import { ExecutiveScatterChart } from "./charts/ScatterChart";
import { ExecutivePieChart } from "./charts/PieChart";
import { ChevronDown, MessageSquare, ArrowUpRight, Zap } from "lucide-react";
import { Button } from "./ui/button";
import { SimulationState } from "./SimulationPanel";

interface ReportRendererProps {
  report: Report;
  auditMode: boolean;
  simState?: SimulationState; // ADDED: Now accepts simulation state
  onExplain: (insight: InsightBlock) => void;
  onAskSpecific: (context: string, type: "section" | "chart" | "insight") => void;
}

const CHART_PALETTE = {
  charts: ["#3b82f6", "#10b981", "#f59e0b", "#8b5cf6", "#ec4899"] 
};

export const ReportRenderer: React.FC<ReportRendererProps> = ({
  report,
  auditMode,
  simState, // Destructure it
  onExplain,
  onAskSpecific
}) => {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set(report.sections.map((s) => s.id))
  );

  const toggleSection = (id: string) => {
    const newSet = new Set(expandedSections);
    newSet.has(id) ? newSet.delete(id) : newSet.add(id);
    setExpandedSections(newSet);
  };

  // --- REAL-TIME SIMULATION LOGIC ---
  const getSimulatedData = (chart: Chart) => {
    if (!simState) return chart.data; // Return raw data if no sim state

    return chart.data.map(d => {
      let modifier = 1.0;

      // 1. Apply Market Growth to projections
      // Heuristic: If it looks like a growth chart or revenue, apply market growth
      if (chart.title.toLowerCase().includes("growth") || 
          chart.title.toLowerCase().includes("forecast") || 
          chart.title.toLowerCase().includes("market")) {
         modifier *= simState.marketGrowth;
      }

      // 2. Apply Pricing Pressure to value/revenue charts
      if (chart.title.toLowerCase().includes("revenue") || 
          chart.title.toLowerCase().includes("sales") ||
          chart.title.toLowerCase().includes("value")) {
         modifier *= simState.pricingPressure;
      }

      // 3. Apply Competitor Impact (inverse) to share/volume
      if (chart.title.toLowerCase().includes("share") || 
          chart.title.toLowerCase().includes("volume")) {
         // If competitor impact is high (1.0), share drops. 
         // Formula: value * (1 - (impact * 0.2)) -> Max 20% hit
         modifier *= (1 - (simState.competitorImpact * 0.2)); 
      }

      return {
        ...d,
        value: d.value * modifier
      };
    });
  };

  const renderChart = (chart: Chart, index: number) => {
    const color = CHART_PALETTE.charts[index % CHART_PALETTE.charts.length];
    
    // Pass "100%" height for responsive layout
    const commonProps = { height: "100%", color };
    
    // CALCULATE SIMULATED DATA
    const simData = getSimulatedData(chart);

    switch (chart.type) {
      case "line": return <ExecutiveLineChart {...commonProps} data={simData} title={chart.title} xKey={chart.xAxisKey} yKey={chart.yAxisKey} />;
      case "bar": return <ExecutiveBarChart {...commonProps} data={simData} title={chart.title} xKey={chart.xAxisKey} yKey={chart.yAxisKey} />;
      case "area": return <ExecutiveAreaChart {...commonProps} data={simData} title={chart.title} xKey={chart.xAxisKey} yKey={chart.yAxisKey} />;
      case "scatter": return <ExecutiveScatterChart {...commonProps} data={simData} title={chart.title} xLabel={chart.xLabel} yLabel={chart.yLabel} />;
      case "pie": return <ExecutivePieChart {...commonProps} data={simData} title={chart.title} />;
      default: return null;
    }
  };

  return (
    <div id="report-view-container" className={`min-h-full pb-20 px-6 py-8 ${auditMode ? "opacity-70 pointer-events-none" : ""}`}>
      
      {/* Lightweight Header */}
      <div className="mb-8 border-b border-border pb-6">
        <div className="flex items-center gap-2 mb-3">
           <span className="text-[10px] font-bold tracking-widest uppercase text-primary bg-primary/10 px-2 py-0.5 rounded">
             {report.query.category}
           </span>
           <span className="text-[10px] text-muted-foreground font-mono">ID: {report.id.slice(0,8)}</span>
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2 tracking-tight">{report.title}</h1>
        <p className="text-muted-foreground font-light text-lg">{report.query.text}</p>
      </div>

      {/* Executive Summary */}
      <div className="mb-10 p-5 rounded-lg border border-primary/20 bg-primary/5">
        <div className="flex justify-between items-start mb-2">
          <h2 className="text-lg font-semibold text-primary">Executive Summary</h2>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onAskSpecific("Executive Summary", "section")}>
            <MessageSquare className="w-3 h-3 text-muted-foreground hover:text-primary" />
          </Button>
        </div>
        <p className="text-foreground/90 leading-relaxed font-light">{report.executive_summary}</p>
      </div>

      {/* Sections */}
      <div className="space-y-6">
        {report.sections.map((section, idx) => (
          <div key={section.id} className="border-b border-border pb-6 last:border-0">
             <button 
                onClick={() => toggleSection(section.id)}
                className="w-full flex items-center justify-between py-2 group hover:text-primary transition-colors"
             >
                <div className="flex items-center gap-3">
                  <span className="text-sm font-mono text-muted-foreground group-hover:text-primary">0{idx+1}</span>
                  <h2 className="text-xl font-semibold">{section.title}</h2>
                </div>
                <ChevronDown className={`w-4 h-4 transition-transform ${expandedSections.has(section.id) ? "rotate-180" : ""}`} />
             </button>

             {expandedSections.has(section.id) && (
               <div className="mt-4 pl-8 space-y-6 animate-in slide-in-from-top-1">
                 <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                 
                 {section.data_blocks?.[0]?.charts?.map((chart: any, i: number) => (
                   <div key={chart.id} className="bg-card/40 border border-border rounded-lg p-6 relative group/chart h-[400px] flex flex-col">
                     <div className="flex justify-between items-center mb-4 shrink-0">
                       <h3 className="font-medium text-sm">{chart.title}</h3>
                       <div className="flex gap-2">
                         {/* Simulation Indicator */}
                         {simState && (simState.marketGrowth !== 1.0 || simState.pricingPressure !== 1.0) && (
                            <span className="text-[10px] text-primary px-2 py-1 bg-primary/10 rounded animate-pulse border border-primary/20">
                              Simulated
                            </span>
                         )}
                         <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover/chart:opacity-100 transition-opacity" onClick={() => onAskSpecific(chart.title, "chart")}>
                            <ArrowUpRight className="w-3 h-3" />
                         </Button>
                       </div>
                     </div>
                     {/* Render Chart with Flex Grow */}
                     <div className="flex-1 w-full min-h-0">
                        {renderChart(chart, i)}
                     </div>
                   </div>
                 ))}

                 {section.subsections?.map((sub: any) => (
                    <div key={sub.id} className="mt-4 border-l-2 border-border pl-4">
                      <h3 className="text-sm font-semibold text-foreground">{sub.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{sub.content}</p>
                    </div>
                 ))}
               </div>
             )}
          </div>
        ))}
      </div>

      {/* Insights */}
      <div className="mt-12">
        <h2 className="text-lg font-bold mb-4 flex items-center gap-2">
          <Zap className="w-4 h-4 text-yellow-500" /> Key Insights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {report.insights.map((insight) => (
            <div key={insight.id} className="p-4 rounded-lg bg-card border border-border hover:border-primary/40 transition-colors group">
               <div className="flex justify-between items-start mb-2">
                 <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                   insight.type === 'recommendation' ? 'bg-green-500/10 text-green-500' : 
                   insight.type === 'caveat' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'
                 }`}>
                   {insight.type}
                 </span>
                 <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                   <Button size="icon" variant="ghost" className="h-6 w-6" onClick={() => onAskSpecific(insight.content, "insight")}>
                     <MessageSquare className="w-3 h-3" />
                   </Button>
                 </div>
               </div>
               <p className="text-sm text-foreground/90">{insight.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};