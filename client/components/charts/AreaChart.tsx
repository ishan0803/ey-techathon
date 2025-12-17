import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { ChartData } from "@shared/types";

interface AreaChartProps {
  data: ChartData[];
  title?: string;
  height?: number | string;
  xKey?: string;
  yKey?: string;
  color?: string;
}

export const ExecutiveAreaChart: React.FC<AreaChartProps> = ({
  data,
  title,
  height = "100%",
  xKey = "label",
  yKey = "value",
  color = "#FFD500",
}) => {
  return (
    <div className="w-full h-full flex flex-col min-h-0">
      {title && (
        <h4 className="text-sm font-semibold text-foreground mb-4 shrink-0">{title}</h4>
      )}
      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height={height}>
          <AreaChart
            data={data}
            margin={{ top: 5, right: 30, left: 0, bottom: 5 }}
          >
            <defs>
              <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
              opacity={0.2}
            />
            <XAxis
              dataKey={xKey}
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: "10px", fontFamily: "var(--font-mono)" }}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: "10px", fontFamily: "var(--font-mono)" }}
              tickLine={false}
              axisLine={false}
              dx={-10}
            />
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
            <Area
              type="monotone"
              dataKey={yKey}
              stroke={color}
              strokeWidth={2}
              fillOpacity={1}
              fill="url(#colorValue)"
              isAnimationActive={true}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};