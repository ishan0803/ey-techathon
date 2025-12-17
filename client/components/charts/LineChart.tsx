import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartData } from "@shared/types";

interface LineChartProps {
  data: ChartData[];
  title?: string;
  height?: number | string;
  xKey?: string;
  yKey?: string;
  color?: string;
}

export const ExecutiveLineChart: React.FC<LineChartProps> = ({
  data,
  title,
  height = "100%", // Default to 100% for responsiveness
  xKey = "label",
  yKey = "value",
  color = "#1a5a9b",
}) => {
  return (
    // CRITICAL FIX: w-full h-full allows the chart to fill the slide container
    <div className="w-full h-full flex flex-col min-h-0">
      {title && (
        <h4 className="text-sm font-semibold text-foreground mb-4 shrink-0">{title}</h4>
      )}
      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height={height}>
          <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} opacity={0.2} />
            <XAxis 
              dataKey={xKey} 
              stroke="hsl(var(--muted-foreground))" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              dy={10}
            />
            <YAxis 
              stroke="hsl(var(--muted-foreground))" 
              fontSize={10} 
              tickLine={false} 
              axisLine={false}
              dx={-10}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsla(var(--card), 0.8)",
                borderColor: "hsl(var(--border))",
                backdropFilter: "blur(8px)",
                borderRadius: "8px",
                color: "hsl(var(--foreground))",
              }}
              cursor={{ stroke: color, strokeWidth: 1, strokeDasharray: "4 4" }}
            />
            <Line
              type="monotone"
              dataKey={yKey}
              stroke={color}
              strokeWidth={3}
              dot={false}
              activeDot={{ r: 6, fill: color, stroke: "hsl(var(--background))", strokeWidth: 2 }}
              isAnimationActive={true}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};