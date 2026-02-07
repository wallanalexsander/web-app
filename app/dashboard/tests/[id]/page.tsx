"use client";

import Link from "next/link";
import { use } from "react";
import { physicalTests } from "@/lib/mock-data";
import { ArrowLeft } from "lucide-react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from "recharts";

function normalize(value: number, min: number, max: number, inverse: boolean): number {
  const normalized = ((value - min) / (max - min)) * 100;
  return Math.round(inverse ? 100 - normalized : normalized);
}

export default function TestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const test = physicalTests.find((t) => t.id === id) ?? physicalTests[0];

  const radarData = [
    { metric: "Vel. 10m", value: normalize(test.speed10m, 1.5, 2.0, true) },
    { metric: "Vel. 30m", value: normalize(test.speed30m, 3.8, 5.0, true) },
    { metric: "Agilidade", value: normalize(test.agility, 7.0, 10.0, true) },
    { metric: "Salto", value: normalize(test.jumpHeight, 40, 70, false) },
    { metric: "Resistencia", value: test.stamina },
    { metric: "Forca", value: test.strength },
    { metric: "Flexibilidade", value: test.flexibility },
  ];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/tests"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Teste de{" "}
            {new Date(test.date).toLocaleDateString("pt-BR", {
              month: "long",
              year: "numeric",
            })}
          </h1>
          <p className="text-sm text-muted-foreground">
            {new Date(test.date).toLocaleDateString("pt-BR")}
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-6">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-foreground">
              Grafico de Performance
            </h3>
            <div className="flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1">
              <span className="text-lg font-bold text-accent">
                {test.overall}
              </span>
              <span className="text-xs text-accent">/100</span>
            </div>
          </div>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(30 6% 16%)" />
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
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-xl border border-border bg-card p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">
            Metricas Detalhadas
          </h3>
          <div className="flex flex-col gap-3">
            {[
              { label: "Velocidade 10m", value: `${test.speed10m}s` },
              { label: "Velocidade 30m", value: `${test.speed30m}s` },
              { label: "Agilidade", value: `${test.agility}s` },
              { label: "Salto Vertical", value: `${test.jumpHeight}cm` },
              { label: "Resistencia", value: `${test.stamina}/100` },
              { label: "Forca", value: `${test.strength}/100` },
              { label: "Flexibilidade", value: `${test.flexibility}/100` },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between border-b border-border py-2 last:border-0"
              >
                <span className="text-sm text-muted-foreground">
                  {item.label}
                </span>
                <span className="text-sm font-bold text-foreground">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
