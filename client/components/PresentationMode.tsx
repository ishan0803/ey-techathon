import React, { useState, useEffect } from "react";
import { Report, Chart } from "@shared/types";
import { X, ChevronRight, ChevronLeft, Zap, PieChart, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ExecutiveBarChart } from "./charts/BarChart";
import { ExecutiveLineChart } from "./charts/LineChart";
import { ExecutiveAreaChart } from "./charts/AreaChart";
import { ExecutiveScatterChart } from "./charts/ScatterChart";
import { ExecutivePieChart } from "./charts/PieChart";

interface PresentationModeProps {
  report: Report;
  isOpen: boolean;
  onClose: () => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({ report, isOpen, onClose }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "ArrowRight" || e.key === "Space") nextSlide();
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, currentSlide]);

  if (!isOpen) return null;

  const slides = [
    { type: "title", content: report },
    { type: "summary", content: report.executive_summary },
    ...report.sections.map(s => ({ type: "section", content: s })),
    { type: "insights", content: report.insights }
  ];

  const totalSlides = slides.length;
  const nextSlide = () => setCurrentSlide(prev => (prev + 1) % totalSlides);
  const prevSlide = () => setCurrentSlide(prev => (prev - 1 + totalSlides) % totalSlides);

  const renderChart = (chart: Chart) => {
    // FIX: Using "100%" height allows the chart to fill the container defined in layout
    const commonProps = { height: "100%", color: "#ffe600" }; 
    switch (chart.type) {
      case "line": return <ExecutiveLineChart {...commonProps} data={chart.data} title="" xKey={chart.xAxisKey} yKey={chart.yAxisKey} />;
      case "bar": return <ExecutiveBarChart {...commonProps} data={chart.data} title="" xKey={chart.xAxisKey} yKey={chart.yAxisKey} />;
      case "area": return <ExecutiveAreaChart {...commonProps} data={chart.data} title="" xKey={chart.xAxisKey} yKey={chart.yAxisKey} />;
      case "scatter": return <ExecutiveScatterChart {...commonProps} data={chart.data} title="" xLabel={chart.xLabel} yLabel={chart.yLabel} />;
      case "pie": return <ExecutivePieChart {...commonProps} data={chart.data} title="" />;
      default: return null;
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-950 text-white flex flex-col h-screen w-screen overflow-hidden animate-in fade-in duration-300 font-sans">
      
      {/* --- CINEMATIC BACKGROUND --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
        <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `linear-gradient(to right, #333 1px, transparent 1px), linear-gradient(to bottom, #333 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
            transform: 'perspective(1000px) rotateX(60deg) translateY(100px) scale(2)',
            transformOrigin: 'center 80%',
            maskImage: 'linear-gradient(to bottom, transparent 0%, black 40%, transparent 90%)'
        }}/>
      </div>

      {/* --- HEADER --- */}
      <div className="h-16 px-6 flex items-center justify-between border-b border-white/10 bg-zinc-900/50 backdrop-blur shrink-0 relative z-10">
        <div className="flex items-center gap-3 opacity-90">
          <div className="p-1.5 bg-primary rounded">
            <Zap className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold tracking-widest text-xs uppercase">AURA Board View</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-zinc-500 font-mono text-xs">SLIDE {currentSlide + 1} / {totalSlides}</span>
          <Button variant="ghost" size="icon" onClick={onClose} className="hover:bg-white/10 rounded-full h-8 w-8"><X className="w-4 h-4" /></Button>
        </div>
      </div>

      {/* --- CONTENT --- */}
      <div className="flex-1 w-full relative overflow-hidden flex items-center justify-center p-8 lg:p-12 z-10">
        {slides[currentSlide].type === "title" && (
          <div className="text-center max-w-5xl space-y-6 animate-in slide-in-from-bottom-8 duration-500">
             <div className="inline-block px-3 py-1 border border-primary/50 text-primary rounded-full text-xs font-bold tracking-widest uppercase bg-primary/10">{report.query.category} Strategy</div>
             <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500">{report.title}</h1>
             <p className="text-xl md:text-2xl text-zinc-400 font-light leading-relaxed max-w-3xl mx-auto">{report.query.text}</p>
          </div>
        )}

        {slides[currentSlide].type === "summary" && (
          <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-in zoom-in-95 duration-500">
            <div className="lg:col-span-4 space-y-4">
               <div className="w-12 h-1 bg-primary rounded-full mb-4" />
               <h2 className="text-xs font-bold text-primary uppercase tracking-widest">Executive Brief</h2>
               <h1 className="text-4xl md:text-5xl font-bold leading-none tracking-tight">Strategic<br />Assessment</h1>
            </div>
            <div className="lg:col-span-8 p-8 bg-zinc-900/80 border border-white/10 rounded-2xl shadow-2xl backdrop-blur-sm">
               <p className="text-lg md:text-xl lg:text-2xl leading-relaxed font-light text-zinc-200">{slides[currentSlide].content as string}</p>
            </div>
          </div>
        )}

        {slides[currentSlide].type === "section" && (
          <div className="w-full max-w-7xl h-full max-h-[80vh] grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center animate-in slide-in-from-right-8 duration-300">
             <div className="flex flex-col justify-center space-y-6 order-2 lg:order-1">
                <div className="flex items-center gap-2 text-primary"><Activity className="w-4 h-4" /><span className="font-mono text-xs uppercase tracking-widest">Analysis Vector {currentSlide}</span></div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">{(slides[currentSlide].content as any).title}</h2>
                <p className="text-base md:text-lg text-zinc-400 leading-relaxed line-clamp-[8]">{(slides[currentSlide].content as any).content}</p>
             </div>
             <div className="order-1 lg:order-2 h-[40vh] lg:h-[50vh] w-full bg-zinc-900/50 border border-white/10 rounded-xl p-4 lg:p-6 shadow-2xl flex flex-col justify-center">
               {(slides[currentSlide].content as any).data_blocks?.[0]?.charts?.[0] ? (
                 <>
                   <div className="mb-4"><h3 className="text-sm font-semibold text-zinc-300">{(slides[currentSlide].content as any).data_blocks[0].charts[0].title}</h3></div>
                   <div className="flex-1 w-full min-h-0">{renderChart((slides[currentSlide].content as any).data_blocks[0].charts[0])}</div>
                 </>
               ) : <div className="flex-1 flex flex-col items-center justify-center text-zinc-700 gap-4"><PieChart className="w-12 h-12 opacity-20" /><p className="text-sm">No visualization available</p></div>}
             </div>
          </div>
        )}

        {slides[currentSlide].type === "insights" && (
          <div className="w-full max-w-6xl h-full flex flex-col justify-center animate-in slide-in-from-bottom-12 duration-500">
            <div className="text-center mb-10 shrink-0"><h2 className="text-xs font-bold text-primary uppercase tracking-widest mb-3">Final Recommendations</h2><h1 className="text-4xl md:text-5xl font-bold">Strategic Imperatives</h1></div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 overflow-y-auto pr-2">
              {(slides[currentSlide].content as any[]).map((insight: any, i: number) => (
                <div key={i} className="p-5 bg-zinc-900 border border-white/10 rounded-xl hover:border-primary/50 transition-colors group flex flex-col justify-center">
                   <div className="flex items-center gap-2 mb-2"><span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border ${insight.type === 'recommendation' ? 'bg-green-900/20 text-green-400 border-green-900/30' : insight.type === 'caveat' ? 'bg-red-900/20 text-red-400 border-red-900/30' : 'bg-blue-900/20 text-blue-400 border-blue-900/30'}`}>{insight.type}</span></div>
                   <p className="text-sm md:text-base font-medium text-zinc-300 group-hover:text-white transition-colors">{insight.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* --- FOOTER --- */}
      <div className="h-20 px-8 flex items-center justify-between shrink-0 bg-zinc-900/30 relative z-10">
        <div className="flex items-center gap-2 text-zinc-600 text-xs"><span className="bg-zinc-800 px-1.5 py-0.5 rounded border border-zinc-700 font-mono">SPACE</span><span>to advance</span></div>
        <div className="flex gap-4">
          <Button variant="outline" size="icon" onClick={prevSlide} className="rounded-full w-10 h-10 border-white/10 hover:bg-white/10 hover:text-white bg-transparent text-white"><ChevronLeft className="w-5 h-5" /></Button>
          <Button variant="default" size="icon" onClick={nextSlide} className="rounded-full w-10 h-10 bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20"><ChevronRight className="w-5 h-5" /></Button>
        </div>
      </div>
    </div>
  );
};