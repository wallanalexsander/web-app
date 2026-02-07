"use client";

import React from "react"

import Link from "next/link";
import { artTemplates, artHistory } from "@/lib/mock-data";
import type { ArtType } from "@/lib/types";
import {
  Lock,
  Palette,
  Dumbbell,
  Trophy,
  Cake,
  ArrowRightLeft,
  CalendarDays,
  Clock,
  Share2,
  ChevronRight,
} from "lucide-react";

const artTypeConfig: Record<
  ArtType,
  { label: string; icon: React.ElementType; color: string }
> = {
  game: { label: "Dia de Jogo", icon: CalendarDays, color: "text-primary" },
  training: { label: "Treino", icon: Dumbbell, color: "text-accent" },
  achievement: { label: "Conquista", icon: Trophy, color: "text-primary" },
  birthday: { label: "Aniversario", icon: Cake, color: "text-chart-4" },
  transfer: {
    label: "Transferencia",
    icon: ArrowRightLeft,
    color: "text-accent",
  },
  match_day: { label: "Escalacao", icon: Palette, color: "text-primary" },
};

export default function ArtsPage() {
  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Criar Arte</h1>
        <p className="text-sm text-muted-foreground">
          Escolha o tipo de arte para criar
        </p>
      </div>

      {/* Art Types Grid */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {(Object.keys(artTypeConfig) as ArtType[]).map((type) => {
          const config = artTypeConfig[type];
          const Icon = config.icon;
          const templates = artTemplates.filter((t) => t.type === type);
          const hasPremiumOnly = templates.every((t) => t.premium);

          return (
            <Link
              key={type}
              href={
                type === "game"
                  ? "/dashboard/arts/game/create"
                  : "/dashboard/arts/game/create"
              }
              className="group relative flex flex-col items-center gap-3 rounded-xl border border-border bg-card p-6 text-center transition-colors hover:border-primary/30 hover:bg-primary/5"
            >
              {hasPremiumOnly && (
                <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                  <Lock className="h-3 w-3" />
                  Pro
                </div>
              )}
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                <Icon className={`h-7 w-7 ${config.color}`} />
              </div>
              <span className="text-sm font-medium text-foreground">
                {config.label}
              </span>
              <span className="text-xs text-muted-foreground">
                {templates.length} template{templates.length !== 1 ? "s" : ""}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Art History */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-foreground">
            Historico de Artes
          </h2>
          <Link
            href="/dashboard/arts/history"
            className="flex items-center gap-1 text-sm text-primary hover:underline"
          >
            Ver tudo
            <ChevronRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {artHistory.slice(0, 4).map((art) => {
            const config = artTypeConfig[art.type];
            const Icon = config.icon;
            return (
              <div
                key={art.id}
                className="flex flex-col overflow-hidden rounded-xl border border-border bg-card"
              >
                {/* Thumbnail */}
                <div className="relative flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10">
                  <Icon className={`h-10 w-10 ${config.color} opacity-30`} />
                  {art.shared && (
                    <div className="absolute right-2 top-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
                      <Share2 className="h-3 w-3 text-accent" />
                    </div>
                  )}
                </div>
                <div className="flex flex-col gap-1 p-3">
                  <span className="truncate text-sm font-medium text-foreground">
                    {art.title}
                  </span>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {new Date(art.createdAt).toLocaleDateString("pt-BR")}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
