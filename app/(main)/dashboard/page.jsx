import { getIndustryInsights } from "@/actions/dashboard";
import DashboardView from "./_component/dashboard-view";
import { getUserOnboardingStatus } from "@/actions/user";
import { redirect } from "next/navigation";
import { format, formatDistanceToNow } from "date-fns";

export default async function DashboardPage() {
  const { isOnboarded } = await getUserOnboardingStatus();

  // If not onboarded, redirect to onboarding page
  // Skip this check if already on the onboarding page
  if (!isOnboarded) {
    redirect("/onboarding");
  }

  const insights = await getIndustryInsights();

  const lastUpdatedLabel = insights?.lastUpdated
    ? format(new Date(insights.lastUpdated), "dd/MM/yyyy")
    : "Not available";

  const nextUpdateLabel = insights?.nextUpdate
    ? formatDistanceToNow(new Date(insights.nextUpdate), { addSuffix: true })
    : "soon";

  return (
    <div className="container mx-auto">
      <DashboardView
        insights={insights}
        lastUpdatedLabel={lastUpdatedLabel}
        nextUpdateLabel={nextUpdateLabel}
      />
    </div>
  );
}
