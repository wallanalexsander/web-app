"use client";

import { currentAthlete } from "@/lib/mock-data";
import { Crown } from "lucide-react";

export function WelcomeHeader() {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-foreground lg:text-3xl">
          {greeting}, {currentAthlete.name.split(" ")[0]}
        </h1>
        <p className="text-sm text-muted-foreground">
          {currentAthlete.position} | {currentAthlete.currentClub}
        </p>
      </div>
      <div className="hidden items-center gap-2 rounded-full bg-primary/10 px-4 py-2 lg:flex">
        <Crown className="h-4 w-4 text-primary" />
        <span className="text-sm font-semibold text-primary">
          {currentAthlete.plan.toUpperCase()}
        </span>
      </div>
    </div>
  );
}
