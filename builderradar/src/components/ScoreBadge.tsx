import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
  label?: string;
  size?: "sm" | "md" | "lg";
}

export function ScoreBadge({ score, label, size = "md" }: ScoreBadgeProps) {
  const color =
    score >= 8
      ? "text-success bg-success/10 border-success/20"
      : score >= 5
        ? "text-warning bg-warning/10 border-warning/20"
        : "text-danger bg-danger/10 border-danger/20";

  const sizeClasses = {
    sm: "text-xs px-2 py-0.5",
    md: "text-sm px-3 py-1",
    lg: "text-2xl px-4 py-2 font-bold",
  };

  return (
    <div className="flex flex-col items-center gap-1">
      <span
        className={cn(
          "rounded-full border font-mono",
          color,
          sizeClasses[size]
        )}
      >
        {score}/10
      </span>
      {label && <span className="text-xs text-muted">{label}</span>}
    </div>
  );
}
