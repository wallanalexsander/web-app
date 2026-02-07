"use client";

import React from "react"

import Link from "next/link";
import { artHistory } from "@/lib/mock-data";
import type { ArtType } from "@/lib/types";
import {
  ArrowLeft,
  Clock,
  Share2,
  Download,
  CalendarDays,
  Dumbbell,
  Trophy,
  Cake,
  ArrowRightLeft,
  Palette,
} from "lucide-react";

const artTypeIcons: Record<ArtType, React.ElementType> = {
  game: CalendarDays,
  training: Dumbbell,
  achievement: Trophy,
  birthday: Cake,
  transfer: ArrowRightLeft,
  match_day: Palette,
};

const artTypeLabels: Record<ArtType, string> = {
  game: "Dia de Jogo",
  training: "Treino",
  achievement: "Conquista",
  birthday: "Aniversario",
  transfer: "Transferencia",
  match_day: "Escalacao",
};

export default function ArtHistoryPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <Link
          href="/dashboard/arts"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            Historico de Artes
          </h1>
          <p className="text-sm text-muted-foreground">
            {artHistory.length} artes criadas
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {artHistory.map((art) => {
          const Icon = artTypeIcons[art.type];
          return (
            <div
              key={art.id}
              className="flex gap-4 rounded-xl border border-border bg-card p-4"
            >
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-primary/10 to-accent/10">
                <Icon className="h-8 w-8 text-primary opacity-50" />
              </div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <span className="text-xs font-medium text-primary">
                    {artTypeLabels[art.type]}
                  </span>
                  <h3 className="text-sm font-semibold text-foreground">
                    {art.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {new Date(art.createdAt).toLocaleDateString("pt-BR")}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      <Download className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-border text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                    >
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
