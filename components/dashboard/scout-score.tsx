"use client";

import { dashboardStats } from "@/lib/mock-data";

export function ScoutScore() {
  const score = dashboardStats.scoutScore;
  const circumference = 2 * Math.PI * 60;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-6">
      <div className="flex w-full items-center justify-between">
        <h3 className="text-lg font-semibold text-foreground">
          Relatorio de Scout
        </h3>
        <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold text-accent">
          Talento Detectado
        </span>
      </div>

      <div className="relative flex h-40 w-40 items-center justify-center">
        <svg className="h-full w-full -rotate-90" viewBox="0 0 140 140">
          <circle
            cx="70"
            cy="70"
            r="60"
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth="8"
          />
          <circle
            cx="70"
            cy="70"
            r="60"
            fill="none"
            stroke="hsl(var(--accent))"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-3xl font-bold text-foreground">{score}%</span>
          <span className="text-xs text-muted-foreground">Score Geral</span>
        </div>
      </div>

      <div className="grid w-full grid-cols-3 gap-3">
        {[
          { label: "Tecnico", value: 92 },
          { label: "Fisico", value: 87 },
          { label: "Tatico", value: 90 },
        ].map((item) => (
          <div key={item.label} className="flex flex-col items-center gap-1">
            <span className="text-lg font-bold text-foreground">
              {item.value}
            </span>
            <span className="text-xs text-muted-foreground">{item.label}</span>
            <div className="h-1.5 w-full rounded-full bg-border">
              <div
                className="h-full rounded-full bg-accent transition-all duration-700"
                style={{ width: `${item.value}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
