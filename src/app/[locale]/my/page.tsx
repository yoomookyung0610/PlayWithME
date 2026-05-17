import Link from "next/link";
import { Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { BottomNav } from "@/components/layout/BottomNav";
import { ActivityCard } from "@/components/activity/ActivityCard";
import { mockActivities, mockCurrentUser } from "@/lib/mock-data";

export default async function MyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isKo = locale === "ko";
  const user = mockCurrentUser;

  const hosting = mockActivities.filter((a) => a.host_id === user.id);
  const joined = mockActivities.filter(
    (a) => a.my_status === "auto_joined" || a.my_status === "approved"
  );
  const pending = mockActivities.filter((a) => a.my_status === "pending");

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-md mx-auto flex items-center h-14 px-4">
          <h1 className="font-bold text-lg">{isKo ? "내 활동" : "My Activities"}</h1>
        </div>
      </header>

      <main className="flex-1 pb-24">
        {/* Profile summary */}
        <div className="bg-gradient-to-br from-primary/10 to-orange-50 dark:from-primary/5 dark:to-background px-4 py-6">
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16 ring-4 ring-primary/20">
              <AvatarFallback className="bg-primary text-primary-foreground text-2xl font-black">
                {user.nickname[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-xl font-black text-foreground">{user.nickname}</h2>
              <p className="text-sm text-muted-foreground">@{user.username}</p>
              <p className="text-sm text-muted-foreground mt-0.5">
                {user.school} · {user.grade}
              </p>
              {user.bio && (
                <p className="text-sm text-foreground mt-1 font-medium">
                  {user.bio}
                </p>
              )}
            </div>
          </div>

          {/* Stats */}
          <div className="flex gap-4 mt-5">
            {[
              { label: isKo ? "만든 활동" : "Hosting", value: hosting.length },
              { label: isKo ? "참가 중" : "Joined", value: joined.length },
              { label: isKo ? "신청 중" : "Pending", value: pending.length },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-black text-primary">{stat.value}</p>
                <p className="text-[11px] text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="px-4 pt-4">
          <Tabs defaultValue="hosting">
            <TabsList className="w-full rounded-xl mb-4">
              <TabsTrigger value="hosting" className="flex-1 rounded-lg text-xs">
                {isKo ? `만든 (${hosting.length})` : `Hosting (${hosting.length})`}
              </TabsTrigger>
              <TabsTrigger value="joined" className="flex-1 rounded-lg text-xs">
                {isKo ? `참가 (${joined.length})` : `Joined (${joined.length})`}
              </TabsTrigger>
              <TabsTrigger value="pending" className="flex-1 rounded-lg text-xs">
                {isKo ? `신청 (${pending.length})` : `Pending (${pending.length})`}
              </TabsTrigger>
            </TabsList>

            {[
              { key: "hosting", items: hosting },
              { key: "joined", items: joined },
              { key: "pending", items: pending },
            ].map(({ key, items }) => (
              <TabsContent key={key} value={key} className="mt-0 space-y-3">
                {items.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-3xl mb-2">📭</p>
                    <p className="text-sm text-muted-foreground">
                      {isKo ? "활동이 없어요" : "No activities"}
                    </p>
                    {key === "hosting" && (
                      <Link
                        href={`/${locale}/create`}
                        className="inline-flex items-center gap-1.5 mt-3 text-sm font-semibold text-primary"
                      >
                        <Plus size={16} />
                        {isKo ? "첫 활동 만들기" : "Create your first activity"}
                      </Link>
                    )}
                  </div>
                ) : (
                  items.map((activity) => (
                    <ActivityCard
                      key={activity.id}
                      activity={activity}
                      locale={locale}
                    />
                  ))
                )}
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </main>

      <BottomNav locale={locale} />
    </div>
  );
}
