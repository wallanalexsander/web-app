import React from "react"
import { recentActivities } from "@/lib/mock-data";
import type { ActivityType } from "@/lib/types";
import { Palette, Dumbbell, Activity, User, Globe, Users } from "lucide-react";

const activityIcons: Record<ActivityType, React.ElementType> = {
  art_created: Palette,
  training_logged: Dumbbell,
  test_completed: Activity,
  profile_updated: User,
  site_published: Globe,
  club_joined: Users,
};

const activityColors: Record<ActivityType, string> = {
  art_created: "bg-primary/10 text-primary",
  training_logged: "bg-chart-4/10 text-chart-4",
  test_completed: "bg-accent/10 text-accent",
  profile_updated: "bg-primary/10 text-primary",
  site_published: "bg-accent/10 text-accent",
  club_joined: "bg-chart-4/10 text-chart-4",
};

function timeAgo(dateStr: string): string {
  const now = new Date();
  const date = new Date(dateStr);
  const diff = Math.floor((now.getTime() - date.getTime()) / 1000);

  if (diff < 3600) return `${Math.floor(diff / 60)} min atras`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h atras`;
  if (diff < 604800) return `${Math.floor(diff / 86400)}d atras`;
  return date.toLocaleDateString("pt-BR", { day: "2-digit", month: "short" });
}

export function RecentActivity() {
  return (
    <div className="flex flex-col gap-4 rounded-xl border border-border bg-card p-6">
      <h3 className="text-lg font-semibold text-foreground">
        Atividade Recente
      </h3>
      <div className="flex flex-col gap-3">
        {recentActivities.map((activity) => {
          const Icon = activityIcons[activity.type];
          const colors = activityColors[activity.type];
          return (
            <div
              key={activity.id}
              className="flex items-center gap-4 rounded-lg bg-secondary/50 p-3"
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${colors}`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <div className="flex flex-1 flex-col">
                <span className="text-sm font-medium text-foreground">
                  {activity.title}
                </span>
                <span className="text-xs text-muted-foreground">
                  {activity.description}
                </span>
              </div>
              <span className="shrink-0 text-xs text-muted-foreground">
                {timeAgo(activity.date)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
