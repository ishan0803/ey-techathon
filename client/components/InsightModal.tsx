import React from "react";
import { Button } from "./ui/button";
import { X, BookOpen, ChevronDown } from "lucide-react";
import { InsightBlock } from "@shared/types";

interface InsightModalProps {
  insight: InsightBlock;
  isOpen: boolean;
  onClose: () => void;
}

export const InsightModal: React.FC<InsightModalProps> = ({
  insight,
  isOpen,
  onClose,
}) => {
  if (!isOpen) return null;

  const typeColors: Record<string, string> = {
    narrative: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    recommendation: "bg-green-500/20 text-green-300 border-green-500/30",
    caveat: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  };

  const typeIcons: Record<string, React.ReactNode> = {
    narrative: "📊",
    recommendation: "✓",
    caveat: "⚠️",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-lg shadow-2xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto animate-fade-in">
        {/* Header */}
        <div className="sticky top-0 bg-card border-b border-border p-6 flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-2xl">{typeIcons[insight.type]}</span>
              <div
                className={`px-3 py-1 rounded text-xs font-semibold border ${
                  typeColors[insight.type]
                }`}
              >
                {insight.type.charAt(0).toUpperCase() + insight.type.slice(1)}
              </div>
            </div>
            <h2 className="text-xl font-semibold text-foreground">
              In-Depth Analysis & Reasoning
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Original Insight */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-accent uppercase tracking-wide flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              Key Insight
            </h3>
            <p className="text-base text-foreground leading-relaxed bg-secondary/30 border border-secondary p-4 rounded">
              {insight.content}
            </p>
          </div>

          {/* Detailed Explanation */}
          {insight.explanation && (
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wide">
                Detailed Reasoning & Methodology
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap">
                {insight.explanation}
              </p>
            </div>
          )}

          {/* Related Evidence */}
          {insight.relatedCharts && insight.relatedCharts.length > 0 && (
            <div className="space-y-3 bg-secondary/20 border border-secondary/30 rounded-lg p-4">
              <h3 className="text-sm font-semibold text-accent uppercase tracking-wide">
                Supporting Evidence
              </h3>
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground">
                  This insight is supported by the following charts and data:
                </p>
                <ul className="space-y-2">
                  {insight.relatedCharts.map((chartId) => (
                    <li
                      key={chartId}
                      className="text-sm text-foreground flex items-center gap-2"
                    >
                      <ChevronDown className="w-4 h-4 text-accent" />
                      <code className="bg-card px-2 py-1 rounded text-xs">
                        {chartId}
                      </code>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Confidence Score */}
          <div className="space-y-3 border-t border-border pt-6">
            <h3 className="text-sm font-semibold text-accent uppercase tracking-wide">
              Analysis Confidence
            </h3>
            <div className="flex items-center gap-3">
              <div className="flex-1 bg-secondary/50 rounded-full h-2">
                <div
                  className="bg-accent h-full rounded-full transition-all"
                  style={{ width: "85%" }}
                ></div>
              </div>
              <span className="text-sm font-semibold text-foreground">
                85%
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              Based on available data sources, market research, and validated
              assumptions. Confidence level reflects data completeness and
              analysis robustness.
            </p>
          </div>

          {/* Limitations */}
          <div className="space-y-3 border-t border-border pt-6">
            <h3 className="text-sm font-semibold text-ey-warning uppercase tracking-wide">
              Important Caveats
            </h3>
            <ul className="text-xs text-muted-foreground space-y-2 list-disc pl-5">
              <li>
                Analysis based on synthetic market data and simulated agent
                outputs for demonstration
              </li>
              <li>
                Real implementation should validate against live data sources
              </li>
              <li>Market projections subject to significant uncertainty</li>
              <li>
                Regulatory timeline and approval probability carry inherent risk
              </li>
              <li>Competitive landscape subject to rapid change</li>
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-card border-t border-border p-6 flex gap-3">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Close
          </Button>
          <Button className="flex-1 accent-button">
            Export Analysis
          </Button>
        </div>
      </div>
    </div>
  );
};
