import { Card } from "@/components/ui/card";
import { TrendingDown, TrendingUp } from "lucide-react";

interface MetricCardProps {
  title: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  color: "blue" | "green" | "cyan" | "red";
}

const colorClasses = {
  blue: "text-blue-600",
  green: "text-green-600",
  cyan: "text-cyan-600",
  red: "text-red-600",
};

export function MetricCard({
  title,
  value,
  change,
  changeType,
  color,
}: MetricCardProps) {
  return (
    <Card className="p-4 bg-white border border-gray-200 h-[73px] w-full">
      <div className="space-y-2">
        <h3 className={`text-lg font-bold ${colorClasses[color]}`}>{value}</h3>
        <div className="flex items-center text-[10px] gap-2 justify-start">
          <p className="text-gray-600">{title}</p>
          <div className="flex items-center gap-1">
            {changeType === "positive" ? (
              <TrendingUp className="h-3 w-3 text-green-500" />
            ) : (
              <TrendingDown className="h-3 w-3 text-red-500" />
            )}
            <span
              className={`text-xs ${
                changeType === "positive" ? "text-green-500" : "text-red-500"
              }`}
            >
              {change}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
