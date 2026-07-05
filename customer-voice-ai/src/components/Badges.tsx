import { cn } from "@/lib/utils";
import {
  CATEGORY_COLORS,
  CATEGORY_LABELS,
  SOURCE_COLORS,
  SOURCE_LABELS,
  type FeedbackCategory,
  type FeedbackSource,
} from "@/lib/types";

export function SourceBadge({ source }: { source: FeedbackSource }) {
  return (
    <span
      className={cn(
        "text-xs px-2 py-0.5 rounded-full border uppercase tracking-wide",
        SOURCE_COLORS[source]
      )}
    >
      {SOURCE_LABELS[source]}
    </span>
  );
}

export function CategoryBadge({ category }: { category: FeedbackCategory }) {
  return (
    <span
      className={cn(
        "text-xs px-2 py-0.5 rounded-full border",
        CATEGORY_COLORS[category]
      )}
    >
      {CATEGORY_LABELS[category]}
    </span>
  );
}

export function SentimentBadge({ sentiment }: { sentiment: "positive" | "neutral" | "negative" }) {
  const colors = {
    positive: "bg-positive/10 text-positive border-positive/20",
    neutral: "bg-neutral/10 text-neutral border-neutral/20",
    negative: "bg-negative/10 text-negative border-negative/20",
  };

  return (
    <span className={cn("text-xs px-2 py-0.5 rounded-full border capitalize", colors[sentiment])}>
      {sentiment}
    </span>
  );
}

export function PriorityBadge({ priority }: { priority: "high" | "medium" | "low" }) {
  const colors = {
    high: "bg-danger/10 text-danger border-danger/20",
    medium: "bg-warning/10 text-warning border-warning/20",
    low: "bg-muted/10 text-muted border-card-border",
  };

  return (
    <span className={cn("text-xs px-2 py-0.5 rounded-full border capitalize", colors[priority])}>
      {priority}
    </span>
  );
}

export function StatCard({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string | number;
  sub?: string;
  color?: string;
}) {
  return (
    <div className="bg-card border border-card-border rounded-xl p-5">
      <p className="text-sm text-muted mb-1">{label}</p>
      <p className={cn("text-3xl font-bold", color)}>{value}</p>
      {sub && <p className="text-xs text-muted mt-1">{sub}</p>}
    </div>
  );
}
