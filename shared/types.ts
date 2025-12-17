/**
 * AURA Agent System Type Definitions
 * Defines the contract for agentic orchestration, data flow, and reporting
 */

export interface ChartData {
  label: string;
  value: number;
  category?: string;
}

export interface Chart {
  id: string;
  type: "line" | "bar" | "area" | "scatter" | "pie";
  title: string;
  description?: string;
  data: ChartData[];
  xAxisKey: string;
  yAxisKey: string;
  xLabel?: string;
  yLabel?: string;
}

export interface DataBlock {
  id: string;
  agentId: string;
  title: string;
  description?: string;
  data: Record<string, any>;
  charts?: Chart[];
  sourceType: "iqvia" | "exim" | "patent" | "clinical" | "internal" | "web";
  timestamp: number;
}

export interface InsightBlock {
  id: string;
  type: "narrative" | "recommendation" | "caveat";
  content: string;
  relatedCharts?: string[];
  explanation?: string;
}

export interface AgentExecution {
  agentId: string;
  agentName: string;
  status: "pending" | "executing" | "completed" | "failed";
  startTime?: number;
  endTime?: number;
  outputs?: DataBlock[];
  error?: string;
}

export interface Query {
  id: string;
  text: string;
  timestamp: number;
  category: "market" | "competitive" | "clinical" | "internal" | "strategic";
  userId: string;
}

export interface Report {
  id: string;
  query: Query;
  title: string;
  executive_summary: string;
  sections: ReportSection[];
  agent_execution_flow: AgentExecution[];
  insights: InsightBlock[];
  generated_at: number;
  generated_by: string;
}

export interface ReportSection {
  id: string;
  title: string;
  content: string;
  data_blocks: DataBlock[];
  subsections?: ReportSection[];
}

export interface AuditRecord {
  report_id: string;
  query_text: string;
  user_id: string;
  user_role: string;
  generated_at: number;
  agent_flow: AgentExecution[];
  data_sources: string[];
}

export interface HistoryEntry {
  id: string;
  query: string;
  report: Report;
  timestamp: number;
  starred: boolean;
}

export const EXAMPLE_QUERIES = [
  {
    title: "Respiratory Market Expansion",
    description:
      "Analyze respiratory disease market size, indications, and unmet needs for portfolio expansion",
    category: "market" as const,
  },
  {
    title: "Competitive Patent Landscape",
    description:
      "Map competitor patent expirations and freedom-to-operate risks in cardiovascular space",
    category: "competitive" as const,
  },
  {
    title: "Clinical Pipeline Risk",
    description:
      "Assess clinical trial failure rates and timeline risks across therapeutic areas",
    category: "clinical" as const,
  },
  {
    title: "Trade & Supply Chain",
    description:
      "Evaluate import-export dependencies and manufacturing risks for key molecules",
    category: "strategic" as const,
  },
];

export const AGENT_DEFINITIONS = [
  {
    id: "master",
    name: "Master Orchestrator",
    description: "Interprets queries and coordinates worker agents",
    icon: "settings",
  },
  {
    id: "iqvia",
    name: "IQVIA Market Insights Agent",
    description:
      "Provides market size, CAGR, and competitor share data from market databases",
    icon: "bar-chart-2",
  },
  {
    id: "exim",
    name: "Trade & Supply Chain Agent",
    description: "Analyzes import-export volumes and dependency ratios",
    icon: "globe",
  },
  {
    id: "patent",
    name: "Patent Landscape Agent",
    description:
      "Maps patent counts, expiry timelines, and freedom-to-operate risks",
    icon: "file-text",
  },
  {
    id: "clinical",
    name: "Clinical Trials Agent",
    description: "Tracks trial counts by phase, indication, and sponsor",
    icon: "activity",
  },
  {
    id: "internal",
    name: "Internal Knowledge Agent",
    description:
      "Extracts insights from internal documents and knowledge base",
    icon: "database",
  },
  {
    id: "web",
    name: "Web Intelligence Agent",
    description:
      "Gathers scientific publications, news, and regulatory guidelines",
    icon: "search",
  },
  {
    id: "graph",
    name: "Visualization Agent",
    description: "Generates optimal charts and visual representations",
    icon: "pie-chart",
  },
  {
    id: "interpret",
    name: "Interpretation Agent",
    description: "Writes consulting-style insights and recommendations",
    icon: "brain",
  },
];
