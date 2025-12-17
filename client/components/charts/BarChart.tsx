import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartData } from "@shared/types";

interface BarChartProps {
  data: ChartData[];
  title?: string;
  height?: number | string;
  xKey?: string;
  yKey?: string;
  color?: string;
}

export const ExecutiveBarChart: React.FC<BarChartProps> = ({
  data,
  title,
  height = "100%",
  xKey = "label",
  yKey = "value",
  color = "#1a5a9b",
}) => {
  return (
    <div className="w-full h-full flex flex-col min-h-0">
      {title && (
        <h4 className="text-sm font-semibold text-foreground mb-4 shrink-0">{title}</h4>
      )}
      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height={height}>
          <BarChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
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
              cursor={{ fill: "hsl(var(--muted)/0.2)" }}
            />
            <Bar
              dataKey={yKey}
              fill={color}
              radius={[4, 4, 0, 0]}
              isAnimationActive={true}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};