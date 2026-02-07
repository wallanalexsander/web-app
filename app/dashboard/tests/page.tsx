"use client";

import Link from "next/link";
import { physicalTests } from "@/lib/mock-data";
import {
  Plus,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Minus,
} from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

export default function TestsPage() {
  const latest = physicalTests[0];
  const previous = physicalTests[1];

  const radarData = [
    { metric: "Vel. 10m", value: normalize(latest.speed10m, 1.5, 2.0, true) },
    { metric: "Vel. 30m", value: normalize(latest.speed30m, 3.8, 5.0, true) },
    { metric: "Agilidade", value: normalize(latest.agility, 7.0, 10.0, true) },
    { metric: "Salto", value: normalize(latest.jumpHeight, 40, 70, false) },
    { metric: "Resistencia", value: latest.stamina },
    { metric: "Forca", value: latest.strength },
    { metric: "Flexibilidade", value: latest.flexibility },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Testes Fisicos
          </h1>
          <p className="text-sm text-muted-foreground">
            {physicalTests.length} testes realizados
          </p>
        </div>
        <Link
          href="/dashboard/tests/new"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Novo Teste
        </Link>
      </div>

      {/* Latest test radar chart */}
      <div className="rounded-xl border border-border bg-card p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground">
            Ultimo Teste - {new Date(latest.date).toLocaleDateString("pt-BR")}
          </h3>
          <div className="flex items-center gap-2 rounded-full bg-accent/10 px-3 py-1">
            <span className="text-lg font-bold text-accent">
              {latest.overall}
            </span>
            <span className="text-xs text-accent">/100</span>
          </div>
        </div>

        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={radarData} cx="50%" cy="50%">
              <PolarGrid
                stroke="hsl(30 6% 16%)"
                strokeDasharray="3 3"
              />
              <PolarAngleAxis
                dataKey="metric"
                tick={{ fill: "hsl(30 8% 55%)", fontSize: 11 }}
              />
              <PolarRadiusAxis
                angle={90}
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />
              <Radar
                dataKey="value"
                stroke="hsl(43 70% 50%)"
                fill="hsl(43 70% 50%)"
                fillOpacity={0.15}
                strokeWidth={2}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(30 8% 8%)",
                  border: "1px solid hsl(30 6% 16%)",
                  borderRadius: "8px",
                  color: "hsl(40 10% 95%)",
                  fontSize: "12px",
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Metrics comparison */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Vel. 10m", latest: latest.speed10m, previous: previous.speed10m, unit: "s", lower: true },
          { label: "Vel. 30m", latest: latest.speed30m, previous: previous.speed30m, unit: "s", lower: true },
          { label: "Agilidade", latest: latest.agility, previous: previous.agility, unit: "s", lower: true },
          { label: "Salto", latest: latest.jumpHeight, previous: previous.jumpHeight, unit: "cm", lower: false },
          { label: "Resistencia", latest: latest.stamina, previous: previous.stamina, unit: "", lower: false },
          { label: "Forca", latest: latest.strength, previous: previous.strength, unit: "", lower: false },
          { label: "Flexibilidade", latest: latest.flexibility, previous: previous.flexibility, unit: "", lower: false },
          { label: "Score Geral", latest: latest.overall, previous: previous.overall, unit: "", lower: false },
        ].map((item) => {
          const diff = item.latest - item.previous;
          const improved = item.lower ? diff < 0 : diff > 0;
          const same = diff === 0;
          return (
            <div
              key={item.label}
              className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4"
            >
              <span className="text-xs text-muted-foreground">
                {item.label}
              </span>
              <span className="text-xl font-bold text-foreground">
                {item.latest}
                {item.unit}
              </span>
              <div className="flex items-center gap-1">
                {same ? (
                  <Minus className="h-3 w-3 text-muted-foreground" />
                ) : improved ? (
                  <TrendingUp className="h-3 w-3 text-accent" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-destructive" />
                )}
                <span
                  className={`text-xs ${
                    same
                      ? "text-muted-foreground"
                      : improved
                        ? "text-accent"
                        : "text-destructive"
                  }`}
                >
                  {same ? "Igual" : `${Math.abs(diff).toFixed(2)}`}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Test History */}
      <div className="flex flex-col gap-3">
        <h3 className="text-lg font-semibold text-foreground">Historico</h3>
        {physicalTests.map((test) => (
          <Link
            key={test.id}
            href={`/dashboard/tests/${test.id}`}
            className="flex items-center justify-between rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
          >
            <div className="flex flex-col">
              <span className="text-sm font-medium text-foreground">
                Teste de{" "}
                {new Date(test.date).toLocaleDateString("pt-BR", {
                  month: "long",
                  year: "numeric",
                })}
              </span>
              <span className="text-xs text-muted-foreground">
                {new Date(test.date).toLocaleDateString("pt-BR")}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 rounded-full bg-primary/10 px-3 py-1">
                <span className="text-sm font-bold text-primary">
                  {test.overall}
                </span>
                <span className="text-xs text-primary">/100</span>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function normalize(
  value: number,
  min: number,
  max: number,
  inverse: boolean
): number {
  const normalized = ((value - min) / (max - min)) * 100;
  return Math.round(inverse ? 100 - normalized : normalized);
}
