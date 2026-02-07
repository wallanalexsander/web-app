import { StatsGrid } from "@/components/dashboard/stats-grid";
import { QuickActionsBar } from "@/components/dashboard/quick-actions-bar";
import { RecentActivity } from "@/components/dashboard/recent-activity";
import { ScoutScore } from "@/components/dashboard/scout-score";
import { WelcomeHeader } from "@/components/dashboard/welcome-header";
import { WeeklyOverview } from "@/components/dashboard/weekly-overview";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <WelcomeHeader />
      <StatsGrid />
      <QuickActionsBar />
      <div className="grid gap-6 lg:grid-cols-2">
        <ScoutScore />
        <WeeklyOverview />
      </div>
      <RecentActivity />
    </div>
  );
}
