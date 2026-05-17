import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Calendar, Users, ChevronLeft, Globe, UserCheck, Lock, Zap, CheckCircle, Clock } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { mockActivities } from "@/lib/mock-data";
import { BottomNav } from "@/components/layout/BottomNav";
import { JoinButton } from "@/components/activity/JoinButton";

const categoryConfig = {
  offline: { label: "오프라인", labelEn: "Offline", neon: "#F97316" },
  online:  { label: "온라인",   labelEn: "Online",  neon: "#60A5FA" },
  study:   { label: "스터디",   labelEn: "Study",   neon: "#C084FC" },
  other:   { label: "기타",     labelEn: "Other",   neon: "#A78BFA" },
};

const MONTHS_LONG_KO = ["1월","2월","3월","4월","5월","6월","7월","8월","9월","10월","11월","12월"];
const MONTHS_LONG_EN = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_KO = ["일","월","화","수","목","금","토"];
const DAYS_EN = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function formatFullDate(dateStr: string, locale: string): string {
  const date = new Date(dateStr);
  const h = date.getHours();
  const m = date.getMinutes().toString().padStart(2, "0");
  const period = h >= 12
    ? (locale === "ko" ? "오후" : "PM")
    : (locale === "ko" ? "오전" : "AM");
  const h12 = (h % 12 || 12).toString();
  const timeStr = `${period} ${h12}:${m}`;
  const year = date.getFullYear();
  const day = DAYS_KO[date.getDay()];

  if (locale === "ko") {
    return `${year}년 ${MONTHS_LONG_KO[date.getMonth()]} ${date.getDate()}일 (${day}) ${timeStr}`;
  }
  return `${DAYS_EN[date.getDay()]}, ${MONTHS_LONG_EN[date.getMonth()]} ${date.getDate()}, ${year} ${timeStr}`;
}

export default async function ActivityDetailPage({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}) {
  const { locale, id } = await params;
  const isKo = locale === "ko";
  const activity = mockActivities.find((a) => a.id === id);

  if (!activity) notFound();

  const config = categoryConfig[activity.category];
  const neon = config.neon;
  const isFull = (activity.participants_count ?? 0) >= activity.max_participants;
  const fillPercent = Math.min(100, ((activity.participants_count ?? 0) / activity.max_participants) * 100);

  const myStatus = activity.my_status;
  const isJoined = myStatus === "auto_joined" || myStatus === "approved";
  const isPending = myStatus === "pending";

  const visibilityMap = {
    public:        { icon: Globe,     label: isKo ? "전체 공개"  : "Public" },
    friends:       { icon: UserCheck, label: isKo ? "친구만"     : "Friends Only" },
    close_friends: { icon: Lock,      label: isKo ? "친한친구만" : "Close Friends" },
  };
  const visConfig = visibilityMap[activity.visibility];
  const VisIcon = visConfig.icon;

  return (
    <div className="flex flex-col min-h-screen pb-24 md:max-w-2xl md:mx-auto" style={{ background: "var(--background)" }}>
      {/* Hero banner */}
      <div className="relative h-44" style={{ background: `${neon}18`, borderBottom: `1px solid ${neon}30` }}>
        {/* 네온 글로우 */}
        <div className="absolute inset-0 opacity-30"
          style={{ background: `radial-gradient(ellipse at center, ${neon}40 0%, transparent 70%)` }} />
        <div className="absolute top-12 left-4 right-4 flex items-center justify-between">
          <Link href={`/${locale}`}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-colors"
            style={{ background: "var(--card)", border: "1px solid var(--border)" }}>
            <ChevronLeft size={20} />
          </Link>
        </div>
        <div className="absolute bottom-4 left-4 flex items-center gap-2">
          <span className="text-[13px] font-bold px-3 py-1 rounded-lg"
            style={{ color: neon, background: `${neon}20`, border: `1px solid ${neon}40` }}>
            {isKo ? config.label : config.labelEn}
          </span>
          {isJoined && (
            <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full"
              style={{ color: "#F97316", background: "#F9731620" }}>
              <CheckCircle size={11} /> {isKo ? "참가 중" : "Joined"}
            </span>
          )}
          {isPending && (
            <span className="flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-full"
              style={{ color: "#FBBF24", background: "#FBBF2420" }}>
              <Clock size={11} /> {isKo ? "신청 중" : "Pending"}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-4 pt-4 space-y-3">
        {/* 제목 + 메타 */}
        <div className="rounded-2xl p-5 border border-border/30" style={{ background: "var(--card)", borderLeft: `4px solid ${neon}` }}>
          <h1 className="text-xl font-black text-foreground leading-tight mb-4">
            {activity.title}
          </h1>

          <div className="flex flex-wrap gap-2 mb-5">
            <span className="flex items-center gap-1 text-[12px] text-muted-foreground px-2.5 py-1 rounded-lg border border-border/30">
              <VisIcon size={12} /> {visConfig.label}
            </span>
            <span className="flex items-center gap-1 text-[12px] font-semibold px-2.5 py-1 rounded-lg"
              style={activity.join_type === "auto"
                ? { color: "#34D399", background: "#34D39920" }
                : { color: "#FBBF24", background: "#FBBF2420" }}>
              {activity.join_type === "auto"
                ? <><Zap size={12} />{isKo ? "자동 참가" : "Auto Join"}</>
                : <><UserCheck size={12} />{isKo ? "승인 필요" : "Approval Required"}</>}
            </span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${neon}20` }}>
                <Calendar size={16} style={{ color: neon }} />
              </div>
              <span className="text-foreground font-medium">{formatFullDate(activity.date, locale)}</span>
            </div>
            {activity.location && (
              <div className="flex items-center gap-3 text-sm">
                <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: `${neon}20` }}>
                  <MapPin size={16} style={{ color: neon }} />
                </div>
                <span className="text-foreground font-medium">{activity.location}</span>
              </div>
            )}
            <div className="flex items-center gap-3 text-sm">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: `${neon}20` }}>
                <Users size={16} style={{ color: neon }} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-foreground font-medium">
                    <span className="font-black" style={{ color: isFull ? "#F87171" : neon }}>
                      {activity.participants_count ?? 0}
                    </span>/{activity.max_participants}{isKo ? "명" : " people"}
                  </span>
                  {isFull && (
                    <span className="text-[11px] font-bold rounded-full px-2 py-0.5"
                      style={{ color: "#F87171", background: "#F8717120" }}>
                      {isKo ? "마감" : "Full"}
                    </span>
                  )}
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "var(--muted)" }}>
                  <div className="h-full rounded-full transition-all"
                    style={{ width: `${fillPercent}%`, background: isFull ? "#F87171" : neon }} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 주최자 */}
        <div className="rounded-2xl p-4 border border-border/30" style={{ background: "var(--card)" }}>
          <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3">
            {isKo ? "주최자" : "Host"}
          </p>
          <div className="flex items-center gap-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="text-base font-bold"
                style={{ background: `${neon}30`, color: neon }}>
                {activity.host?.nickname?.[0] ?? "?"}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-bold text-foreground">{activity.host?.nickname ?? "Unknown"}</p>
              <p className="text-[12px] text-muted-foreground">{activity.host?.school} · {activity.host?.grade}</p>
            </div>
          </div>
        </div>

        {/* 소개 */}
        <div className="rounded-2xl p-4 border border-border/30" style={{ background: "var(--card)" }}>
          <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mb-3">
            {isKo ? "활동 소개" : "About"}
          </p>
          <p className="text-sm text-foreground leading-relaxed whitespace-pre-line">
            {activity.description}
          </p>
        </div>
      </div>

      {/* Join button */}
      <div className="fixed bottom-16 left-0 right-0 px-4 pb-2 z-40">
        <div className="max-w-md mx-auto">
          <JoinButton
            activityId={id}
            locale={locale}
            joinType={activity.join_type}
            isFull={isFull}
            myStatus={activity.my_status}
          />
        </div>
      </div>

      <BottomNav locale={locale} />
    </div>
  );
}
