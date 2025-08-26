"use client";

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", red: 10, blue: 35, green: 8 },
  { month: "Feb", red: 5, blue: 15, green: 28 },
  { month: "Mar", red: 8, blue: 12, green: 15 },
  { month: "Apr", red: 12, blue: 8, green: 25 },
  { month: "May", red: 15, blue: 10, green: 18 },
  { month: "Jun", red: 8, blue: 22, green: 48 },
  { month: "Jul", red: 18, blue: 25, green: 35 },
  { month: "Aug", red: 22, blue: 38, green: 15 },
  { month: "Sep", red: 12, blue: 28, green: 20 },
];

export function SalesChart() {
  return (
    <div className="h-[163px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <XAxis
            dataKey="month"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#6B7280" }}
          />
          <YAxis
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 12, fill: "#6B7280" }}
            tickFormatter={(value: unknown) => `${value}m`}
          />
          <Bar dataKey="red" fill="#EF4444" radius={[2, 2, 0, 0]} />
          <Bar dataKey="blue" fill="#3B82F6" radius={[2, 2, 0, 0]} />
          <Bar dataKey="green" fill="#10B981" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
