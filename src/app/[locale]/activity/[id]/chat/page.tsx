import Link from "next/link";
import { ChevronLeft, Send, Construction } from "lucide-react";
import { BottomNav } from "@/components/layout/BottomNav";
import { mockActivities } from "@/lib/mock-data";
import { notFound } from "next/navigation";

export default async function ChatPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const isKo = locale === "ko";
  const activity = mockActivities.find((a) => a.id === id);
  if (!activity) notFound();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-md mx-auto flex items-center h-14 px-4 gap-3">
          <Link
            href={`/${locale}/activity/${id}`}
            className="p-1.5 rounded-full hover:bg-muted transition-colors"
          >
            <ChevronLeft size={22} />
          </Link>
          <div>
            <h1 className="font-bold text-sm leading-tight line-clamp-1">
              {activity.title}
            </h1>
            <p className="text-[11px] text-muted-foreground">
              {isKo ? "참가자 채팅" : "Participant Chat"}
            </p>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-24 text-center">
        <div className="bg-card rounded-3xl p-8 max-w-xs">
          <Construction size={48} className="text-primary mx-auto mb-4" />
          <h2 className="font-black text-lg text-foreground mb-2">
            {isKo ? "채팅 준비 중" : "Chat Coming Soon"}
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {isKo
              ? "실시간 채팅 기능은 Phase 5에서 Supabase Realtime으로 구현될 예정이에요."
              : "Real-time chat will be implemented with Supabase Realtime in Phase 5."}
          </p>
          <div className="flex items-center gap-2 mt-4 p-3 bg-muted rounded-xl">
            <div className="flex-1 h-9 bg-background rounded-lg" />
            <div className="w-9 h-9 bg-primary/20 rounded-lg flex items-center justify-center">
              <Send size={16} className="text-primary" />
            </div>
          </div>
        </div>
      </main>

      <BottomNav locale={locale} />
    </div>
  );
}
