import { Bell, UserCheck, MessageCircle, UserPlus } from "lucide-react";
import { BottomNav } from "@/components/layout/BottomNav";
import { mockNotifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import type { NotificationType } from "@/lib/supabase/types";

function getNotificationIcon(type: NotificationType) {
  switch (type) {
    case "join_request":
      return { icon: UserCheck, color: "bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400" };
    case "join_approved":
      return { icon: UserCheck, color: "bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400" };
    case "join_rejected":
      return { icon: UserCheck, color: "bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400" };
    case "new_message":
      return { icon: MessageCircle, color: "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400" };
    case "friend_request":
    case "friend_accepted":
      return { icon: UserPlus, color: "bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400" };
    default:
      return { icon: Bell, color: "bg-muted text-muted-foreground" };
  }
}

function timeAgo(dateStr: string, isKo: boolean): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (isKo) {
    if (minutes < 1) return "방금";
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    return `${days}일 전`;
  } else {
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  }
}

export default async function NotificationsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isKo = locale === "ko";

  const unread = mockNotifications.filter((n) => !n.read);
  const read = mockNotifications.filter((n) => n.read);

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-md mx-auto flex items-center justify-between h-14 px-4">
          <h1 className="font-bold text-lg">{isKo ? "알림" : "Notifications"}</h1>
          {unread.length > 0 && (
            <span className="text-xs font-semibold text-primary bg-primary/10 px-2 py-0.5 rounded-full">
              {isKo ? `새 알림 ${unread.length}개` : `${unread.length} new`}
            </span>
          )}
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-24">
        {mockNotifications.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <Bell size={48} className="text-muted-foreground/30 mb-3" />
            <p className="text-base font-semibold text-foreground mb-1">
              {isKo ? "새로운 알림이 없어요" : "No new notifications"}
            </p>
          </div>
        ) : (
          <>
            {unread.length > 0 && (
              <div className="mb-4">
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                  {isKo ? "새 알림" : "New"}
                </p>
                <div className="space-y-2">
                  {unread.map((notif) => {
                    const { icon: Icon, color } = getNotificationIcon(notif.type);
                    return (
                      <div
                        key={notif.id}
                        className="flex items-start gap-3 bg-card rounded-2xl p-4 border-l-4 border-primary shadow-sm"
                      >
                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", color)}>
                          <Icon size={18} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-foreground leading-snug">
                            {notif.content}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1">
                            {timeAgo(notif.created_at, isKo)}
                          </p>
                        </div>
                        <div className="w-2 h-2 rounded-full bg-primary shrink-0 mt-2" />
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {read.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 px-1">
                  {isKo ? "이전 알림" : "Earlier"}
                </p>
                <div className="space-y-2">
                  {read.map((notif) => {
                    const { icon: Icon, color } = getNotificationIcon(notif.type);
                    return (
                      <div
                        key={notif.id}
                        className="flex items-start gap-3 bg-card rounded-2xl p-4 opacity-60"
                      >
                        <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", color)}>
                          <Icon size={18} />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-foreground leading-snug">
                            {notif.content}
                          </p>
                          <p className="text-[11px] text-muted-foreground mt-1">
                            {timeAgo(notif.created_at, isKo)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <BottomNav locale={locale} unreadCount={unread.length} />
    </div>
  );
}
