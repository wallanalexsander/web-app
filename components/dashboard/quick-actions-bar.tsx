"use client";

import React from "react"

import Link from "next/link";
import { quickActions } from "@/lib/mock-data";
import {
  Palette,
  Dumbbell,
  Activity,
  Globe,
  Lock,
  ArrowRight,
} from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  palette: Palette,
  dumbbell: Dumbbell,
  activity: Activity,
  globe: Globe,
};

export function QuickActionsBar() {
  return (
    <div className="flex flex-col gap-3">
      <h2 className="text-lg font-semibold text-foreground">Acoes Rapidas</h2>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {quickActions.map((action) => {
          const Icon = iconMap[action.icon] || Palette;
          return (
            <Link
              key={action.id}
              href={action.href}
              className="group relative flex items-center gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-primary/30 hover:bg-primary/5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div className="flex flex-1 flex-col">
                <span className="text-sm font-medium text-foreground">
                  {action.label}
                </span>
                {action.premium && (
                  <span className="flex items-center gap-1 text-xs text-primary">
                    <Lock className="h-3 w-3" />
                    Pro
                  </span>
                )}
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
