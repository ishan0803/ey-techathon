import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { ChartData } from "@shared/types";

interface PieChartProps {
  data: ChartData[];
  title?: string;
  height?: number | string;
  colors?: string[];
}

export const ExecutivePieChart: React.FC<PieChartProps> = ({
  data,
  title,
  height = "100%",
  colors = [
    "#FFD500",
    "#5A6B7B",
    "#2E7D32",
    "#ED6C02",
    "#C62828",
    "#2E2E38",
  ],
}) => {
  return (
    <div className="w-full h-full flex flex-col min-h-0">
      {title && (
        <h4 className="text-sm font-semibold text-foreground mb-4 shrink-0">{title}</h4>
      )}
      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height={height}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="label"
              cx="50%"
              cy="50%"
              outerRadius={80}
              label={(entry) => `${entry.label}`}
              labelLine={false}
              isAnimationActive={true}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={colors[index % colors.length]} stroke="hsl(var(--card))" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: "hsla(var(--card), 0.9)",
                borderColor: "hsl(var(--border))",
                borderRadius: "8px",
                backdropFilter: "blur(8px)",
                color: "hsl(var(--foreground))",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
            />
            <Legend
              wrapperStyle={{ paddingTop: "10px", fontSize: "11px", fontFamily: "var(--font-mono)" }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};