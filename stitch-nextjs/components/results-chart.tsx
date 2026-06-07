"use client";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from "recharts";
import { MotionReveal } from "./motion-reveal";

type MetricItem = {
  label: string;
  metric: string;
  value?: number;
  highlight?: boolean;
};

type Props = {
  data: MetricItem[];
  title?: string;
  color?: string;
  highlightColor?: string;
  compact?: boolean;
};

const isNumeric = (v: unknown): v is number => typeof v === "number" && !isNaN(v);

export default function ResultsChart({ data, title, color = "#2563EB", highlightColor = "#7C3AED", compact }: Props) {
  const chartData = data.filter((d) => isNumeric(d.value));

  if (chartData.length === 0) {
    return (
      <MotionReveal className={`bg-white rounded-2xl ${compact ? "p-4 sm:p-6" : "p-5 sm:p-8"}`}>
        {title && <h3 className={`font-bold text-foreground mb-4 sm:mb-6 ${compact ? "text-fluid-h4" : "text-fluid-h3"}`}>{title}</h3>}
        <div className="grid grid-cols-2 gap-2 sm:gap-4">
          {data.map((d) => (
            <div key={d.label} className={`${d.highlight ? "bg-accent/5 rounded-xl p-2 sm:p-4" : "text-center p-1.5 sm:p-3"}`}>
              <div className={`font-extrabold tracking-tight ${d.highlight ? "text-fluid-metric text-accent mb-0.5 sm:mb-1" : "text-fluid-metric-sm text-accent"}`}>{d.metric}</div>
              <div className="text-fluid-sm text-secondary font-medium leading-tight">{d.label}</div>
            </div>
          ))}
        </div>
      </MotionReveal>
    );
  }

  const maxVal = Math.max(...chartData.map((d) => d.value!));

  return (
    <MotionReveal className={`bg-white rounded-2xl ${compact ? "p-4 sm:p-6" : "p-5 sm:p-8"}`}>
      {title && <h3 className={`font-bold text-foreground mb-4 sm:mb-6 ${compact ? "text-fluid-h4" : "text-fluid-h3"}`}>{title}</h3>}
      <div className="grid grid-cols-2 gap-2 sm:gap-3 mb-4 sm:mb-6">
        {data.slice(0, 4).map((d) => (
          <div key={d.label} className={`${d.highlight ? "bg-accent/5 rounded-xl p-2 sm:p-3" : "text-center p-1.5 sm:p-2"}`}>
            <div className={`font-extrabold tracking-tight ${d.highlight ? "text-fluid-metric-sm text-accent" : "text-fluid-metric-sm text-accent"}`}>{d.metric}</div>
            <div className="text-fluid-sm text-secondary font-medium leading-tight">{d.label}</div>
          </div>
        ))}
      </div>
      <ResponsiveContainer width="100%" height={compact ? 140 : 200}>
        <BarChart data={chartData} layout="vertical" margin={{ left: 80, right: 8, top: 0, bottom: 0 }}>
          <XAxis type="number" domain={[0, maxVal * 1.15]} hide />
          <YAxis
            type="category"
            dataKey="label"
            tick={{ fontSize: 10, fill: "#3F3F46" }}
            tickLine={false}
            axisLine={false}
            width={110}
          />
          <Tooltip
            formatter={(value, name, props) => [`${props.payload.metric}`, props.payload.label]}
            contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", fontSize: "12px" }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={compact ? 12 : 18}>
            {chartData.map((entry, idx) => (
              <Cell key={idx} fill={entry.highlight ? highlightColor : color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </MotionReveal>
  );
}
