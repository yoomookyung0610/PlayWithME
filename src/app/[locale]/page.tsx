import { Suspense } from "react";
import { ActivityFeed } from "@/components/activity/ActivityFeed";
import { mockActivities, mockCurrentUser, mockNotifications, mockFriends } from "@/lib/mock-data";

export default async function FeedPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <Suspense fallback={
      <div className="flex items-center justify-center min-h-screen">
        <div className="w-8 h-8 border-2 border-border border-t-primary rounded-full animate-spin" />
      </div>
    }>
      <ActivityFeed
        locale={locale}
        activities={mockActivities}
        friends={mockFriends}
        notifications={mockNotifications}
        currentUser={mockCurrentUser}
      />
    </Suspense>
  );
}
