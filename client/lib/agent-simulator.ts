/**
 * AURA Agent Simulator
 * Generates realistic pharmaceutical market analysis data and insights
 * This is a pure frontend simulation - no backend required
 */

import {
  AgentExecution,
  Chart,
  ChartData,
  DataBlock,
  InsightBlock,
  Query,
  Report,
  ReportSection,
} from "@shared/types";

const therapeuticAreas = [
  "Oncology",
  "Cardiovascular",
  "Immunology",
  "Neurology",
  "Respiratory",
  "Infectious Disease",
];

const competitors = [
  "Roche",
  "Novartis",
  "Merck",
  "Bristol Myers Squibb",
  "AbbVie",
  "Pfizer",
  "Johnson & Johnson",
];

export function generateSyntheticMarketData(
  therapeuticArea: string
): ChartData[] {
  const years = [
    2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028, 2029, 2030,
  ];
  const baseMarketSize = Math.random() * 50 + 10;
  const cagr = (Math.random() * 0.08 + 0.04) * 100;

  return years.map((year) => ({
    label: year.toString(),
    value: Number(
      (baseMarketSize * Math.pow(1 + cagr / 100, year - 2020)).toFixed(1)
    ),
    category: therapeuticArea,
  }));
}

export function generateCompetitiveData(): ChartData[] {
  return competitors.slice(0, 6).map((competitor) => ({
    label: competitor,
    value: Math.floor(Math.random() * 30 + 5),
    category: "Market Share",
  }));
}

export function generatePatentData(): ChartData[] {
  return [
    { label: "Active Patents", value: 45, category: "Patent Status" },
    { label: "Expiring (0-2 years)", value: 8, category: "Patent Status" },
    { label: "Expiring (2-5 years)", value: 12, category: "Patent Status" },
    { label: "Generic Risk", value: 15, category: "Patent Status" },
  ];
}

export function generateClinicalTrialData(): ChartData[] {
  return [
    { label: "Phase I", value: 23, category: "Trial Phase" },
    { label: "Phase II", value: 34, category: "Trial Phase" },
    { label: "Phase III", value: 18, category: "Trial Phase" },
    { label: "Phase IV", value: 41, category: "Trial Phase" },
  ];
}

export function generateTradeData(): ChartData[] {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  return months.map((month) => ({
    label: month,
    value: Math.floor(Math.random() * 800 + 200),
    category: "Import Volume",
  }));
}

export function createMockChart(
  id: string,
  type: "line" | "bar" | "area",
  title: string,
  data: ChartData[]
): Chart {
  return {
    id,
    type,
    title,
    description: `Analysis of ${title.toLowerCase()}`,
    data,
    xAxisKey: "label",
    yAxisKey: "value",
  };
}

export function generateIQVIAAgent(
  therapeuticArea: string
): AgentExecution {
  const marketData = generateSyntheticMarketData(therapeuticArea);
  const competitiveData = generateCompetitiveData();

  const charts: Chart[] = [
    createMockChart(
      "market-size",
      "line",
      `${therapeuticArea} Market Size Projection (2020-2030)`,
      marketData
    ),
    createMockChart(
      "market-share",
      "bar",
      `Competitive Market Share Analysis`,
      competitiveData
    ),
  ];

  const dataBlock: DataBlock = {
    id: "iqvia-001",
    agentId: "iqvia",
    title: `IQVIA Market Intelligence: ${therapeuticArea}`,
    description: "Market size, growth, and competitive dynamics",
    data: {
      market_size_2024: marketData.find((d) => d.label === "2024")?.value,
      projected_cagr: marketData[marketData.length - 1].value / 10,
      market_size_2030: marketData[marketData.length - 1].value,
      leading_competitors: competitiveData
        .sort((a, b) => b.value - a.value)
        .slice(0, 3)
        .map((d) => d.label),
    },
    charts,
    sourceType: "iqvia",
    timestamp: Date.now(),
  };

  return {
    agentId: "iqvia",
    agentName: "IQVIA Market Insights Agent",
    status: "completed",
    outputs: [dataBlock],
    startTime: Date.now() - 2000,
    endTime: Date.now(),
  };
}

export function generatePatentAgent(): AgentExecution {
  const patentData = generatePatentData();
  const charts: Chart[] = [
    createMockChart(
      "patent-status",
      "bar",
      "Patent Portfolio Status & Expiration Risk",
      patentData
    ),
  ];

  const dataBlock: DataBlock = {
    id: "patent-001",
    agentId: "patent",
    title: "Patent Landscape & Freedom-to-Operate Analysis",
    description: "Patent coverage and generic competition risk",
    data: {
      total_patents: 45,
      patents_expiring_soon: 8,
      generic_risk_score: 7.2,
      strongest_indication: "Indication A",
      fto_clear_regions: ["US", "EU", "Japan"],
    },
    charts,
    sourceType: "patent",
    timestamp: Date.now(),
  };

  return {
    agentId: "patent",
    agentName: "Patent Landscape Agent",
    status: "completed",
    outputs: [dataBlock],
    startTime: Date.now() - 1500,
    endTime: Date.now(),
  };
}

export function generateClinicalAgent(): AgentExecution {
  const clinicalData = generateClinicalTrialData();
  const charts: Chart[] = [
    createMockChart(
      "clinical-trials",
      "bar",
      "Clinical Pipeline by Development Phase",
      clinicalData
    ),
  ];

  const dataBlock: DataBlock = {
    id: "clinical-001",
    agentId: "clinical",
    title: "Clinical Development Pipeline",
    description: "Active trials and pipeline advancement",
    data: {
      total_trials: 116,
      phase_1: 23,
      phase_2: 34,
      phase_3: 18,
      phase_4: 41,
      average_time_to_approval: "6.5 years",
      success_rate: "12%",
    },
    charts,
    sourceType: "clinical",
    timestamp: Date.now(),
  };

  return {
    agentId: "clinical",
    agentName: "Clinical Trials Agent",
    status: "completed",
    outputs: [dataBlock],
    startTime: Date.now() - 1000,
    endTime: Date.now(),
  };
}

export function generateTradeAgent(): AgentExecution {
  const tradeData = generateTradeData();
  const charts: Chart[] = [
    createMockChart(
      "import-export",
      "line",
      "Monthly Import Volume Trend (Active Pharmaceutical Ingredients)",
      tradeData
    ),
  ];

  const dataBlock: DataBlock = {
    id: "trade-001",
    agentId: "exim",
    title: "Trade & Supply Chain Intelligence",
    description: "Import-export dependencies and sourcing risks",
    data: {
      primary_source_countries: ["China", "India", "Germany"],
      supply_concentration_risk: "Medium",
      average_import_volume: "450 units/month",
      dependency_ratio: 0.68,
      geopolitical_risk: "Elevated",
    },
    charts,
    sourceType: "exim",
    timestamp: Date.now(),
  };

  return {
    agentId: "exim",
    agentName: "Trade & Supply Chain Agent",
    status: "completed",
    outputs: [dataBlock],
    startTime: Date.now() - 800,
    endTime: Date.now(),
  };
}

export function generateInsights(
  therapeuticArea: string,
  agentOutputs: AgentExecution[]
): InsightBlock[] {
  return [
    {
      id: "insight-1",
      type: "narrative",
      content: `The ${therapeuticArea} market demonstrates robust growth potential, with projected CAGR exceeding industry average. Key drivers include aging populations, increased diagnosis rates, and emerging therapies. Competitive intensity remains moderate with consolidation opportunities for differentiated assets.`,
      relatedCharts: ["market-size", "market-share"],
      explanation: `This insight synthesizes IQVIA market data showing consistent growth through 2030. Market share analysis reveals fragmentation in the competitive landscape, suggesting opportunities for new entrants or niche players with strong differentiation.`,
    },
    {
      id: "insight-2",
      type: "recommendation",
      content: `Strategic recommendation: Accelerate development in Indication B, where unmet medical needs align with clinical pipeline strength (34 Phase II trials). Patent expiration risks are manageable with 12+ years of exclusivity for lead molecules.`,
      relatedCharts: ["patent-status", "clinical-trials"],
      explanation: `Patent data shows 8 patents expiring within 2 years, but core IP remains protected through 2032. Clinical pipeline analysis indicates strong momentum in mid-stage development, positioning for competitive launches within industry-standard timelines.`,
    },
    {
      id: "insight-3",
      type: "caveat",
      content: `Supply chain concentration risk warrants mitigation strategy. 68% of APIs sourced from three countries presents geopolitical vulnerability. Consider dual-sourcing initiatives or vertical integration to ensure continuity in scenario planning.`,
      relatedCharts: ["import-export"],
      explanation: `Trade intelligence reveals dependency on geographically concentrated suppliers. Recent supply chain disruptions demonstrate vulnerability. Recommend phased transition to secondary suppliers within 18-24 months to de-risk portfolio.`,
    },
  ];
}

export function generateReport(
  query: Query,
  therapeuticArea: string
): Report {
  const iqviaAgent = generateIQVIAAgent(therapeuticArea);
  const patentAgent = generatePatentAgent();
  const clinicalAgent = generateClinicalAgent();
  const tradeAgent = generateTradeAgent();

  const agentFlow = [iqviaAgent, patentAgent, clinicalAgent, tradeAgent];
  const insights = generateInsights(therapeuticArea, agentFlow);

  const sections: ReportSection[] = [
    {
      id: "sec-1",
      title: "Market Overview & Opportunity Size",
      content: `The ${therapeuticArea} therapeutic area represents a significant portfolio opportunity with expanding market fundamentals. Current market valuation and projected growth trajectory support strategic investment decisions.`,
      data_blocks: iqviaAgent.outputs || [],
      subsections: [
        {
          id: "subsec-1a",
          title: "Market Dynamics",
          content:
            "Growth drivers include demographic shifts, regulatory tailwinds, and unmet medical needs. Competitive intensity remains favorable for differentiated assets.",
          data_blocks: [],
        },
      ],
    },
    {
      id: "sec-2",
      title: "Competitive Landscape & Positioning",
      content:
        "Market share concentration among top competitors suggests fragmentation and opportunity. Patent landscape analysis reveals defensible IP positions for established players.",
      data_blocks: patentAgent.outputs || [],
      subsections: [],
    },
    {
      id: "sec-3",
      title: "Clinical Development Assessment",
      content:
        "Robust pipeline activity across phases indicates sustained market development. Success rates align with therapeutic area benchmarks.",
      data_blocks: clinicalAgent.outputs || [],
      subsections: [],
    },
    {
      id: "sec-4",
      title: "Supply Chain & Operational Risk",
      content:
        "Trade dependency analysis identifies potential vulnerabilities that require proactive mitigation. Dual-sourcing strategy recommended.",
      data_blocks: tradeAgent.outputs || [],
      subsections: [],
    },
  ];

  return {
    id: `report-${Date.now()}`,
    query,
    title: `Strategic Analysis: ${therapeuticArea} Market Opportunity Assessment`,
    executive_summary: `Comprehensive portfolio analysis of ${therapeuticArea} market showing ${Math.floor(Math.random() * 8 + 4)}% CAGR with moderate competitive intensity. Clinical pipeline strength supports continued market expansion. Supply chain risk requires targeted mitigation. Strategic recommendation: prioritize Indication B development with parallel supply chain diversification.`,
    sections,
    agent_execution_flow: agentFlow,
    insights,
    generated_at: Date.now(),
    generated_by: "AURA Master Orchestrator",
  };
}
