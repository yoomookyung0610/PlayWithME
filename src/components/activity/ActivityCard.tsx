"use client";

import Link from "next/link";
import { MapPin, Calendar, Users, Lock, Globe, UserCheck, Zap, CheckCircle, Clock, Timer } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { Activity } from "@/lib/supabase/types";

/* ── 만료까지 남은 시간 계산 ── */
function getExpiryInfo(activity: Activity): { label: string; urgent: boolean } | null {
  const start = new Date(activity.date).getTime();
  const expires = start + activity.auto_delete_hours * 3600 * 1000;
  const now = Date.now();
  if (now < start) return null; // 아직 시작 전
  const remaining = expires - now;
  if (remaining <= 0) return null; // 이미 만료
  const mins = Math.floor(remaining / 60000);
  const hrs = Math.floor(mins / 60);
  const label = hrs > 0
    ? `${hrs}시간 ${mins % 60 > 0 ? `${mins % 60}분` : ""} 후 삭제`.trim()
    : `${mins}분 후 삭제`;
  return { label, urgent: remaining < 30 * 60 * 1000 };
}

/* ── 카테고리 네온 컬러 ── */
const categoryConfig = {
  offline: { label: "오프라인", labelEn: "Offline", neon: "#F97316", border: "border-l-[#F97316]" },
  online:  { label: "온라인",   labelEn: "Online",  neon: "#60A5FA", border: "border-l-[#60A5FA]" },
  study:   { label: "스터디",   labelEn: "Study",   neon: "#C084FC", border: "border-l-[#C084FC]" },
  other:   { label: "기타",     labelEn: "Other",   neon: "#A78BFA", border: "border-l-[#A78BFA]" },
};

const visibilityConfig = {
  public:        { icon: Globe,     labelKo: "전체공개",  labelEn: "Public" },
  friends:       { icon: UserCheck, labelKo: "친구만",    labelEn: "Friends" },
  close_friends: { icon: Lock,      labelKo: "친한친구",  labelEn: "Close" },
};

/* ── 날짜 포맷 (서버/클라이언트 동일 출력) ── */
const MONTHS_EN = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

function formatTime(date: Date, locale: string) {
  const h = date.getHours(), m = date.getMinutes().toString().padStart(2, "0");
  const period = h >= 12 ? (locale === "ko" ? "오후" : "PM") : (locale === "ko" ? "오전" : "AM");
  return `${period} ${(h % 12 || 12)}:${m}`;
}

function formatDate(dateStr: string, locale: string): string {
  const date = new Date(dateStr);
  const now = new Date();
  const tmr = new Date(now); tmr.setDate(now.getDate() + 1);
  const isToday = date.toDateString() === now.toDateString();
  const isTmr   = date.toDateString() === tmr.toDateString();
  const t = formatTime(date, locale);
  if (isToday) return locale === "ko" ? `오늘 ${t}` : `Today ${t}`;
  if (isTmr)   return locale === "ko" ? `내일 ${t}` : `Tomorrow ${t}`;
  const mo = date.getMonth(), d = date.getDate();
  return locale === "ko" ? `${mo + 1}월 ${d}일 ${t}` : `${MONTHS_EN[mo]} ${d} ${t}`;
}

export function ActivityCard({ activity, locale }: { activity: Activity; locale: string }) {
  const cat = categoryConfig[activity.category];
  const vis = visibilityConfig[activity.visibility];
  const VisIcon = vis.icon;
  const count = activity.participants_count ?? 0;
  const isFull = count >= activity.max_participants;
  const fillPct = Math.min(100, (count / activity.max_participants) * 100);
  const myStatus = activity.my_status;
  const isJoined = myStatus === "auto_joined" || myStatus === "approved";
  const isPending = myStatus === "pending";
  const expiryInfo = getExpiryInfo(activity);

  return (
    <Link href={`/${locale}/activity/${activity.id}`}>
      <div className={cn(
        "bg-card rounded-2xl border-l-4 border border-border/30 overflow-hidden",
        "transition-all duration-200 active:scale-[0.98] hover:border-border/60",
        cat.border,
      )}>
        <div className="p-4">
          {/* 상단: 제목 + 상태 */}
          <div className="flex items-start justify-between gap-2 mb-3">
            <h3 className="font-bold text-[15px] text-foreground leading-tight flex-1 line-clamp-2">
              {activity.title}
            </h3>
            <div className="flex flex-col gap-1 items-end shrink-0">
              {isJoined && (
                <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ color: "#F97316", background: "#F9731620" }}>
                  <CheckCircle size={10} /> 참가 중
                </span>
              )}
              {isPending && (
                <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
                  style={{ color: "#FBBF24", background: "#FBBF2420" }}>
                  <Clock size={10} /> 신청 중
                </span>
              )}
            </div>
          </div>

          {/* 배지 행 */}
          <div className="flex items-center gap-2 flex-wrap mb-3">
            {/* 카테고리 */}
            <span className="text-[11px] font-bold px-2 py-0.5 rounded-md"
              style={{ color: cat.neon, background: `${cat.neon}20` }}>
              {locale === "ko" ? cat.label : cat.labelEn}
            </span>
            {/* 공개 범위 */}
            <span className="flex items-center gap-0.5 text-[11px] text-muted-foreground">
              <VisIcon size={11} />
              {locale === "ko" ? vis.labelKo : vis.labelEn}
            </span>
            {/* 참가 방식 */}
            <span className="flex items-center gap-0.5 text-[11px] font-semibold"
              style={{ color: activity.join_type === "auto" ? "#F97316" : "#FBBF24" }}>
              {activity.join_type === "auto"
                ? <><Zap size={11} />{locale === "ko" ? "자동참가" : "Auto"}</>
                : <><UserCheck size={11} />{locale === "ko" ? "승인필요" : "Approval"}</>}
            </span>
            {/* 자동삭제 타이머 (진행 중일 때만) */}
            {expiryInfo && (
              <span className="flex items-center gap-0.5 text-[11px] font-bold ml-auto"
                style={{ color: expiryInfo.urgent ? "#F87171" : "#94A3B8" }}>
                <Timer size={11} />
                {expiryInfo.label}
              </span>
            )}
          </div>

          {/* 자동삭제 설정 (시작 전) */}
          {!expiryInfo && (
            <div className="flex items-center gap-1 mb-3 text-[11px] text-muted-foreground">
              <Timer size={11} />
              <span>
                {locale === "ko"
                  ? `모임 시작 후 ${activity.auto_delete_hours}시간 자동삭제`
                  : `Auto-delete ${activity.auto_delete_hours}h after start`}
              </span>
            </div>
          )}

          {/* 날짜 / 장소 */}
          <div className="space-y-1.5 mb-3">
            <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
              <Calendar size={13} style={{ color: cat.neon }} className="shrink-0" />
              <span>{formatDate(activity.date, locale)}</span>
            </div>
            {activity.location && (
              <div className="flex items-center gap-1.5 text-[13px] text-muted-foreground">
                <MapPin size={13} style={{ color: cat.neon }} className="shrink-0" />
                <span className="truncate">{activity.location}</span>
              </div>
            )}
          </div>

          {/* 참가자 바 */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-[12px] text-muted-foreground">
                <Users size={13} />
                <span>
                  <span className="font-black" style={{ color: isFull ? "#F87171" : cat.neon }}>
                    {count}
                  </span>/{activity.max_participants}명
                </span>
              </div>
              {isFull && (
                <span className="text-[11px] font-bold rounded-full px-2 py-0.5"
                  style={{ color: "#F87171", background: "#F8717120" }}>
                  {locale === "ko" ? "마감" : "Full"}
                </span>
              )}
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all"
                style={{ width: `${fillPct}%`, background: isFull ? "#F87171" : cat.neon }} />
            </div>
          </div>

          {/* 호스트 */}
          <div className="flex items-center gap-2 mt-3 pt-3 border-t border-border/30">
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-[11px] font-bold"
                style={{ background: `${cat.neon}30`, color: cat.neon }}>
                {activity.host?.nickname?.[0] ?? "?"}
              </AvatarFallback>
            </Avatar>
            <span className="text-[12px] text-muted-foreground">
              <span className="font-semibold text-foreground">{activity.host?.nickname}</span>
              {activity.host?.school && ` · ${activity.host.school}`}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
