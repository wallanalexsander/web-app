"use client";

import { useState } from "react";
import Link from "next/link";
import { trainings } from "@/lib/mock-data";
import type { TrainingType } from "@/lib/types";
import { Plus, Dumbbell, Clock, Flame, ChevronRight } from "lucide-react";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

const typeConfig: Record<
  TrainingType,
  { label: string; color: string; bg: string }
> = {
  tecnico: { label: "Tecnico", color: "text-primary", bg: "bg-primary/10" },
  tatico: { label: "Tatico", color: "text-chart-4", bg: "bg-chart-4/10" },
  fisico: { label: "Fisico", color: "text-accent", bg: "bg-accent/10" },
  jogo: { label: "Jogo", color: "text-primary", bg: "bg-primary/10" },
  academia: { label: "Academia", color: "text-chart-4", bg: "bg-chart-4/10" },
};

const intensityConfig: Record<string, { label: string; color: string }> = {
  baixa: { label: "Baixa", color: "text-accent" },
  media: { label: "Media", color: "text-primary" },
  alta: { label: "Alta", color: "text-destructive" },
};

export default function TrainingPage() {
  const [view, setView] = useState<"list" | "calendar">("list");

  const trainingDates = trainings.map((t) => new Date(t.date));

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Treinos</h1>
          <p className="text-sm text-muted-foreground">
            {trainings.length} treinos registrados
          </p>
        </div>
        <Link
          href="/dashboard/training/new"
          className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Plus className="h-4 w-4" />
          Novo Treino
        </Link>
      </div>

      {/* View toggle */}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setView("list")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            view === "list"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-foreground"
          }`}
        >
          Lista
        </button>
        <button
          type="button"
          onClick={() => setView("calendar")}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            view === "calendar"
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-muted-foreground hover:text-foreground"
          }`}
        >
          Calendario
        </button>
      </div>

      {view === "calendar" && (
        <div className="rounded-xl border border-border bg-card p-6">
          <style>{`
            .rdp {
              --rdp-cell-size: 40px;
              --rdp-accent-color: hsl(43 70% 50%);
              --rdp-background-color: hsl(43 70% 50% / 0.1);
              color: hsl(40 10% 95%);
              margin: 0 auto;
            }
            .rdp-day_today {
              font-weight: bold;
              color: hsl(43 70% 50%);
            }
            .rdp-button:hover:not([disabled]) {
              background-color: hsl(30 6% 14%);
            }
            .rdp-head_cell {
              color: hsl(30 8% 55%);
              font-size: 0.75rem;
            }
            .rdp-nav_button {
              color: hsl(30 8% 55%);
            }
            .rdp-caption_label {
              font-size: 1rem;
              font-weight: 600;
            }
            .rdp-day_selected {
              background-color: hsl(43 70% 50% / 0.2) !important;
              color: hsl(43 70% 50%) !important;
            }
          `}</style>
          <DayPicker
            mode="multiple"
            selected={trainingDates}
            showOutsideDays
          />
        </div>
      )}

      {view === "list" && (
        <div className="flex flex-col gap-3">
          {trainings.map((training) => {
            const tConfig = typeConfig[training.type];
            const iConfig = intensityConfig[training.intensity];
            return (
              <div
                key={training.id}
                className="flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30"
              >
                <div
                  className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${tConfig.bg}`}
                >
                  <Dumbbell className={`h-6 w-6 ${tConfig.color}`} />
                </div>
                <div className="flex flex-1 flex-col gap-1">
                  <span className="text-sm font-semibold text-foreground">
                    {training.title}
                  </span>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
                    <span
                      className={`rounded-full px-2 py-0.5 ${tConfig.bg} ${tConfig.color}`}
                    >
                      {tConfig.label}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {training.duration} min
                    </span>
                    <span className={`flex items-center gap-1 ${iConfig.color}`}>
                      <Flame className="h-3 w-3" />
                      {iConfig.label}
                    </span>
                  </div>
                  {training.notes && (
                    <p className="mt-1 text-xs text-muted-foreground">
                      {training.notes}
                    </p>
                  )}
                </div>
                <div className="flex flex-col items-end gap-1">
                  <span className="text-xs text-muted-foreground">
                    {new Date(training.date).toLocaleDateString("pt-BR")}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
