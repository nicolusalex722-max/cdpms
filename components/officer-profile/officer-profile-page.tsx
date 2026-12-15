// components/officer-profile/officer-profile-page.tsx

import { ProfileHeader } from "./profile-header";
import { ProfileSummary } from "./profile-summary";
import { PersonalInformation } from "./personal-information";
import { EmploymentInformation } from "./employment-information";
import { PerformanceOverview } from "./performance-overview";
import { AssignedGoals } from "./assigned-goals";
import { ActivityHistory } from "./activity-history";
import { ReportsHistory } from "./reports-history";
import { ApprovalHistory } from "./approval-history";
import { AchievementsCard } from "./achievements-card";
import { RecentTimeline } from "./recent-timeline";
import { ProfileActions } from "./profile-actions";

export function OfficerProfilePage() {
  return (
    <div className="space-y-6">
      <ProfileHeader />
      <ProfileSummary />
      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="space-y-6">
          <PersonalInformation />
          <PerformanceOverview />
          <AssignedGoals />
          <ActivityHistory />
          <ReportsHistory />
          <ApprovalHistory />
          <RecentTimeline />
        </div>
        <div className="space-y-6">
          <EmploymentInformation />
          <AchievementsCard />
          <ProfileActions />
        </div>
      </div>
    </div>
  );
}
