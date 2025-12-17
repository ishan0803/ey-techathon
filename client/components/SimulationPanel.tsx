import React from "react";
import { Sliders, RefreshCw, TrendingUp, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";

export interface SimulationState {
  marketGrowth: number; // 0.5 to 1.5 (default 1.0)
  competitorImpact: number; // 0.0 to 1.0 (default 0.0)
  pricingPressure: number; // 0.5 to 1.5 (default 1.0)
}

interface SimulationPanelProps {
  state: SimulationState;
  onChange: (newState: SimulationState) => void;
  onReset: () => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const SimulationPanel: React.FC<SimulationPanelProps> = ({
  state,
  onChange,
  onReset,
  isOpen,
  onToggle
}) => {
  if (!isOpen) {
    return (
      <Button
        onClick={onToggle}
        className="fixed bottom-12 right-6 z-50 shadow-2xl gap-2 rounded-full h-12 px-6 animate-in slide-in-from-bottom-4 bg-primary text-primary-foreground hover:scale-105 transition-transform"
      >
        <Sliders className="w-4 h-4" />
        Simulate Scenarios
      </Button>
    );
  }

  return (
    <div className="fixed bottom-12 right-6 z-50 w-80 bg-card/95 backdrop-blur-xl border border-border shadow-2xl rounded-2xl overflow-hidden animate-in slide-in-from-bottom-4 fade-in">
      <div className="p-4 border-b border-border flex items-center justify-between bg-muted/50">
        <div className="flex items-center gap-2">
          <Sliders className="w-4 h-4 text-primary" />
          <span className="font-semibold text-sm">Strategy Simulator</span>
        </div>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onReset} title="Reset">
            <RefreshCw className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="icon" className="h-6 w-6" onClick={onToggle}>
            <span className="text-lg leading-none">&times;</span>
          </Button>
        </div>
      </div>

      <div className="p-5 space-y-6">
        {/* Market Growth Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> CAGR Adjustment
            </label>
            <Badge variant="outline" className="text-[10px] font-mono">
              {((state.marketGrowth - 1) * 100).toFixed(0)}%
            </Badge>
          </div>
          <Slider
            value={[state.marketGrowth]}
            min={0.5}
            max={1.5}
            step={0.1}
            onValueChange={([val]) => onChange({ ...state, marketGrowth: val })}
            className="cursor-pointer"
          />
        </div>

        {/* Competitor Impact Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="text-xs font-medium text-muted-foreground flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" /> Pricing Pressure
            </label>
            <Badge variant="outline" className="text-[10px] font-mono">
              {((1 - state.pricingPressure) * 100).toFixed(0)}%
            </Badge>
          </div>
          <Slider
            value={[state.pricingPressure]}
            min={0.5}
            max={1.0}
            step={0.05}
            onValueChange={([val]) => onChange({ ...state, pricingPressure: val })}
            className="cursor-pointer"
          />
        </div>

        <div className="pt-2 border-t border-border">
          <p className="text-[10px] text-muted-foreground text-center">
            Adjusting these factors recalculates all projections in real-time.
          </p>
        </div>
      </div>
    </div>
  );
};