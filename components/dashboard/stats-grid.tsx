import { dashboardStats } from "@/lib/mock-data";
import { Palette, Activity, Dumbbell, Globe, Target, Clock } from "lucide-react";

const stats = [
  {
    label: "Artes Criadas",
    value: dashboardStats.totalArts,
    icon: Palette,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Testes Fisicos",
    value: dashboardStats.totalTests,
    icon: Activity,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    label: "Treinos",
    value: dashboardStats.totalTrainings,
    icon: Dumbbell,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
  {
    label: "Visitas ao Site",
    value: dashboardStats.siteViews.toLocaleString("pt-BR"),
    icon: Globe,
    color: "text-primary",
    bg: "bg-primary/10",
  },
  {
    label: "Score Scout",
    value: `${dashboardStats.scoutScore}%`,
    icon: Target,
    color: "text-accent",
    bg: "bg-accent/10",
  },
  {
    label: "Min. Semanal",
    value: `${dashboardStats.weeklyTrainingMinutes}`,
    icon: Clock,
    color: "text-chart-4",
    bg: "bg-chart-4/10",
  },
];

export function StatsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => {
        const Icon = stat.icon;
        return (
          <div
            key={stat.label}
            className="flex flex-col gap-3 rounded-xl border border-border bg-card p-4"
          >
            <div
              className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bg}`}
            >
              <Icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
