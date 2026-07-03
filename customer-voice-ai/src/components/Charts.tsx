"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DashboardStats } from "@/lib/types";

const SENTIMENT_COLORS = {
  positive: "#22c55e",
  neutral: "#a1a1aa",
  negative: "#ef4444",
};

export function SentimentPie({ stats }: { stats: DashboardStats }) {
  const data = [
    { name: "Positive", value: stats.positiveCount, color: SENTIMENT_COLORS.positive },
    { name: "Neutral", value: stats.neutralCount, color: SENTIMENT_COLORS.neutral },
    { name: "Negative", value: stats.negativeCount, color: SENTIMENT_COLORS.negative },
  ].filter((d) => d.value > 0);

  if (data.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-muted text-sm">
        No feedback yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={50}
          outerRadius={80}
          dataKey="value"
          stroke="none"
        >
          {data.map((entry) => (
            <Cell key={entry.name} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: "#16161a",
            border: "1px solid #27272a",
            borderRadius: "8px",
          }}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function SentimentTrend({ stats }: { stats: DashboardStats }) {
  if (stats.sentimentTrend.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-muted text-sm">
        No trend data yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={200}>
      <AreaChart data={stats.sentimentTrend}>
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
        <XAxis
          dataKey="date"
          tick={{ fill: "#a1a1aa", fontSize: 11 }}
          tickFormatter={(v) => v.slice(5)}
        />
        <YAxis tick={{ fill: "#a1a1aa", fontSize: 11 }} />
        <Tooltip
          contentStyle={{
            background: "#16161a",
            border: "1px solid #27272a",
            borderRadius: "8px",
          }}
        />
        <Area type="monotone" dataKey="positive" stackId="1" stroke="#22c55e" fill="#22c55e40" />
        <Area type="monotone" dataKey="neutral" stackId="1" stroke="#a1a1aa" fill="#a1a1aa40" />
        <Area type="monotone" dataKey="negative" stackId="1" stroke="#ef4444" fill="#ef444440" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function TopFeaturesChart({
  features,
}: {
  features: Array<{ theme: string; count: number }>;
}) {
  if (features.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-muted text-sm">
        No feature requests yet
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={Math.max(200, features.length * 40)}>
      <BarChart data={features} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
        <XAxis type="number" tick={{ fill: "#a1a1aa", fontSize: 11 }} />
        <YAxis
          type="category"
          dataKey="theme"
          tick={{ fill: "#a1a1aa", fontSize: 11 }}
          width={120}
        />
        <Tooltip
          contentStyle={{
            background: "#16161a",
            border: "1px solid #27272a",
            borderRadius: "8px",
          }}
        />
        <Bar dataKey="count" fill="#6366f1" radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

export function TopProblemsChart({
  problems,
}: {
  problems: Array<{ theme: string; count: number; priority: string }>;
}) {
  if (problems.length === 0) {
    return (
      <div className="h-48 flex items-center justify-center text-muted text-sm">
        No problems detected
      </div>
    );
  }

  const colors: Record<string, string> = {
    high: "#ef4444",
    medium: "#eab308",
    low: "#a1a1aa",
  };

  return (
    <ResponsiveContainer width="100%" height={Math.max(200, problems.length * 40)}>
      <BarChart data={problems} layout="vertical">
        <CartesianGrid strokeDasharray="3 3" stroke="#27272a" horizontal={false} />
        <XAxis type="number" tick={{ fill: "#a1a1aa", fontSize: 11 }} />
        <YAxis
          type="category"
          dataKey="theme"
          tick={{ fill: "#a1a1aa", fontSize: 11 }}
          width={120}
        />
        <Tooltip
          contentStyle={{
            background: "#16161a",
            border: "1px solid #27272a",
            borderRadius: "8px",
          }}
        />
        <Bar dataKey="count" radius={[0, 4, 4, 0]}>
          {problems.map((entry) => (
            <Cell key={entry.theme} fill={colors[entry.priority] ?? "#a1a1aa"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
