import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/Logo";
import { 
  Zap, Activity, Globe, Shield, Brain, 
  BarChart3, FileText, Database, Network, 
  ChevronRight, Lock
} from "lucide-react";
import { useAuth } from "@/lib/auth-context";

export default function Landing() {
  const navigate = useNavigate();
  const { signIn } = useAuth();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrolled, setScrolled] = useState(false);

  // Parallax & Scroll Effect
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleEnter = () => {
    signIn(); // Mock sign in
    navigate("/workspace");
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden font-sans selection:bg-primary/30 relative">
      
      {/* --- CINEMATIC FIXED BACKGROUND --- */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-zinc-950 to-black" />
        
        {/* Animated 3D Grid Floor */}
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
        
        {/* Dynamic Glow Orbs */}
        <div 
            className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] mix-blend-screen animate-pulse-glow" 
            style={{ transform: `translate(${mousePos.x * -0.5}px, ${mousePos.y * -0.5}px)` }}
        />
        <div 
            className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[100px] mix-blend-screen animate-pulse-glow" 
            style={{ animationDelay: '2s', transform: `translate(${mousePos.x * 0.5}px, ${mousePos.y * 0.5}px)` }}
        />
      </div>

      {/* --- HEADER --- */}
      <header className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${scrolled ? 'bg-black/80 backdrop-blur-md border-white/10' : 'bg-transparent border-transparent'}`}>
        <div className="container-wide h-20 flex items-center justify-between px-8">
          <div className="flex items-center gap-3">
            <Logo className="w-10 h-10" />
            <div className="flex flex-col">
              <span className="font-bold tracking-tight text-lg leading-none">AURA</span>
              <span className="text-[10px] text-muted-foreground font-mono tracking-widest uppercase">Intelligence OS</span>
            </div>
          </div>
          
          <div className="flex items-center gap-6">
             <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
               <span className="text-white cursor-pointer hover:text-primary transition-colors">Platform</span>
               <span className="hover:text-white transition-colors cursor-pointer">Security</span>
               <span className="hover:text-white transition-colors cursor-pointer">Enterprise</span>
             </nav>
             <div className="h-6 w-px bg-white/10 hidden md:block" />
             <Button 
                onClick={handleEnter}
                variant="outline"
                className="bg-white/5 hover:bg-white/10 text-white border-white/10 backdrop-blur-md transition-all hover:scale-105 hover:border-primary/50"
             >
                Launch Console
             </Button>
          </div>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <main className="relative z-10 pt-32 pb-20 flex flex-col items-center justify-center min-h-[85vh]">
        
        {/* 3D Floating Hero Container */}
        <div 
          className="relative w-full max-w-5xl mx-auto text-center perspective-1000 px-6"
          style={{
            transform: `rotateX(${-mousePos.y * 0.2}deg) rotateY(${mousePos.x * 0.2}deg)`,
            transition: 'transform 0.1s ease-out'
          }}
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono font-bold tracking-widest mb-10 animate-in fade-in slide-in-from-top-8 duration-1000 shadow-[0_0_20px_rgba(255,230,0,0.1)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            SYSTEM ONLINE V2.4
          </div>
          
          {/* Main Title */}
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 text-white drop-shadow-2xl animate-in zoom-in-95 duration-1000">
            STRATEGIC<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-white/40">INTELLIGENCE</span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 font-light">
            The first autonomous agentic system for pharmaceutical portfolio planning.
            Synthesize <span className="text-primary font-medium">market data</span>, <span className="text-blue-400 font-medium">patents</span>, and <span className="text-green-400 font-medium">clinical trials</span> in real-time.
          </p>

          {/* Action Button (Removed Watch Demo) */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            <Button 
              size="lg" 
              onClick={handleEnter}
              className="h-16 px-12 text-lg bg-primary text-black font-bold hover:bg-primary/90 shadow-[0_0_40px_rgba(255,230,0,0.3)] hover:shadow-[0_0_60px_rgba(255,230,0,0.5)] transition-all scale-100 hover:scale-105 active:scale-95 rounded-full"
            >
              Initialize Workspace
              <Zap className="ml-2 w-5 h-5 fill-current" />
            </Button>
          </div>
        </div>

        {/* --- LIVE METRICS BAR --- */}
        <div className="w-full max-w-6xl mx-auto mt-24 border-y border-white/5 bg-black/40 backdrop-blur-sm grid grid-cols-2 md:grid-cols-4 divide-x divide-white/5">
           {[
             { label: "Data Points Processed", value: "8.4B+", icon: Database, color: "text-blue-400" },
             { label: "Active Clinical Trials", value: "450K+", icon: Activity, color: "text-green-400" },
             { label: "Patents Indexed", value: "12.2M", icon: FileText, color: "text-primary" },
             { label: "Security Level", value: "Tier 4", icon: Lock, color: "text-purple-400" },
           ].map((stat, i) => (
             <div key={i} className="p-6 flex flex-col items-center text-center gap-2 group hover:bg-white/5 transition-colors">
                <stat.icon className={`w-5 h-5 ${stat.color} opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform`} />
                <div className="text-2xl font-bold text-white">{stat.value}</div>
                <div className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{stat.label}</div>
             </div>
           ))}
        </div>
      </main>

      {/* --- DETAILS SECTION: NEURAL ARCHITECTURE --- */}
      <section className="relative z-10 py-32 border-t border-white/5 bg-black/80 backdrop-blur-xl">
         <div className="container-wide px-8">
            <div className="max-w-3xl mx-auto text-center mb-20">
               <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4">Neural Architecture</h2>
               <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Orchestrated Intelligence</h3>
               <p className="text-xl text-zinc-400 leading-relaxed">
                 AURA isn't just a chatbot. It is a swarm of specialized autonomous agents, 
                 each an expert in a specific pharmaceutical domain, working in concert to solve complex strategic problems.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
               <AgentCard 
                 icon={Brain} 
                 title="Master Orchestrator" 
                 role="Strategy & Synthesis"
                 desc="Decomposes high-level strategic queries into execution plans. Aggregates findings from sub-agents into cohesive narratives."
                 color="text-primary"
                 delay={0}
               />
               <AgentCard 
                 icon={BarChart3} 
                 title="IQVIA Market Agent" 
                 role="Commercial Intelligence"
                 desc="Real-time access to global sales data, prescription volumes, and market share trends across 120+ countries."
                 color="text-blue-400"
                 delay={100}
               />
               <AgentCard 
                 icon={Activity} 
                 title="Clinical Ops Agent" 
                 role="R&D Pipeline"
                 desc="Monitors ClinicalTrials.gov and EU/Asia registries to track competitor study phases, endpoints, and recruitment status."
                 color="text-green-400"
                 delay={200}
               />
               <AgentCard 
                 icon={FileText} 
                 title="Patent Landscape Agent" 
                 role="Legal & IP"
                 desc="Analyzes USPTO/EPO filings to identify exclusivity cliffs, Freedom-to-Operate (FTO) risks, and generic entry dates."
                 color="text-purple-400"
                 delay={300}
               />
               <AgentCard 
                 icon={Network} 
                 title="Supply Chain Agent" 
                 role="Trade & Logistics"
                 desc="Maps API sourcing dependencies and export-import flows to identify geopolitical risks and manufacturing bottlenecks."
                 color="text-orange-400"
                 delay={400}
               />
               <AgentCard 
                 icon={Shield} 
                 title="Regulatory Agent" 
                 role="Compliance"
                 desc="Scans FDA/EMA guidelines and approval letters to predict regulatory hurdles and label expansion opportunities."
                 color="text-teal-400"
                 delay={500}
               />
            </div>
         </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="relative z-10 py-12 border-t border-white/10 bg-black text-center">
         <div className="flex items-center justify-center gap-2 mb-4 opacity-50">
            <div className="w-6 h-6 bg-zinc-800 rounded flex items-center justify-center text-xs font-bold">A</div>
            <span className="font-bold tracking-tight">AURA INTELLIGENCE</span>
         </div>
         <p className="text-zinc-600 text-sm">
           © 2025 AURA Enterprise. pharmaceutical Strategic Intelligence System. <br />
           All data processed in secure, isolated environments.
         </p>
      </footer>

    </div>
  );
}

// --- SUBCOMPONENT: AGENT CARD ---
function AgentCard({ icon: Icon, title, role, desc, color, delay }: any) {
  return (
    <div 
      className="group relative p-8 rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative z-10 flex flex-col h-full">
        <div className={`w-12 h-12 rounded-xl bg-black/50 flex items-center justify-center mb-6 border border-white/10 shadow-inner group-hover:scale-110 transition-transform duration-500`}>
           <Icon className={`w-6 h-6 ${color}`} />
        </div>
        
        <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">{role}</h4>
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          {title}
          <ChevronRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
        </h3>
        <p className="text-zinc-400 text-sm leading-relaxed flex-1">
          {desc}
        </p>

        <div className={`h-1 w-0 group-hover:w-full ${color.replace('text-', 'bg-')} transition-all duration-700 mt-6 opacity-50`} />
      </div>
    </div>
  )
}