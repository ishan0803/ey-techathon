import React from "react";
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ZAxis
} from "recharts";

interface ScatterDataPoint {
  label: string;
  x: number;
  y: number;
  size?: number;
  category?: string;
}

interface ScatterChartProps {
  data: ScatterDataPoint[];
  title?: string;
  height?: number | string;
  xLabel?: string;
  yLabel?: string;
  color?: string;
}

export const ExecutiveScatterChart: React.FC<ScatterChartProps> = ({
  data,
  title,
  height = "100%",
  xLabel = "X Axis",
  yLabel = "Y Axis",
  color = "#FFD500",
}) => {
  return (
    <div className="w-full h-full flex flex-col min-h-0">
      {title && (
        <h4 className="text-sm font-semibold text-foreground mb-4 shrink-0">{title}</h4>
      )}
      <div className="flex-1 min-h-0 w-full relative">
        <ResponsiveContainer width="100%" height={height}>
          <ScatterChart
            margin={{ top: 20, right: 20, bottom: 20, left: 20 }}
            data={data}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
              opacity={0.2}
            />
            <XAxis
              type="number"
              dataKey="x"
              name={xLabel}
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: "10px", fontFamily: "var(--font-mono)" }}
              tickLine={false}
              axisLine={false}
              dy={10}
            />
            <YAxis
              type="number"
              dataKey="y"
              name={yLabel}
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: "10px", fontFamily: "var(--font-mono)" }}
              tickLine={false}
              axisLine={false}
              dx={-10}
            />
            <ZAxis type="number" dataKey="size" range={[50, 400]} />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsla(var(--card), 0.9)",
                borderColor: "hsl(var(--border))",
                borderRadius: "8px",
                backdropFilter: "blur(8px)",
                color: "hsl(var(--foreground))",
              }}
              labelStyle={{ color: "hsl(var(--foreground))" }}
              cursor={{ strokeDasharray: "3 3" }}
            />
            <Scatter name={title} data={data} fill={color} />
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};