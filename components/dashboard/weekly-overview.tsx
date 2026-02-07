"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const weeklyData = [
  { day: "Seg", minutos: 90 },
  { day: "Ter", minutos: 60 },
  { day: "Qua", minutos: 75 },
  { day: "Qui", minutos: 90 },
  { day: "Sex", minutos: 60 },
  { day: "Sab", minutos: 45 },
  { day: "Dom", minutos: 0 },
];

export function WeeklyOverview() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Treinos da Semana
        </h3>
        <span className="text-sm text-muted-foreground">420 min total</span>
      </div>

      <div className="h-48">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={weeklyData}>
            <XAxis
              dataKey="day"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "hsl(30 8% 55%)", fontSize: 12 }}
            />
            <YAxis hide />
            <Tooltip
              cursor={{ fill: "hsl(30 6% 14%)" }}
              contentStyle={{
                backgroundColor: "hsl(30 8% 8%)",
                border: "1px solid hsl(30 6% 16%)",
                borderRadius: "8px",
                color: "hsl(40 10% 95%)",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`${value} min`, "Treino"]}
            />
            <Bar
              dataKey="minutos"
              fill="hsl(43 70% 50%)"
              radius={[4, 4, 0, 0]}
              maxBarSize={40}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-3 gap-3 border-t border-border pt-4">
        {[
          { label: "Tecnico", count: 3 },
          { label: "Fisico", count: 2 },
          { label: "Tatico", count: 1 },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center">
            <span className="text-lg font-bold text-foreground">
              {item.count}
            </span>
            <span className="text-xs text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
