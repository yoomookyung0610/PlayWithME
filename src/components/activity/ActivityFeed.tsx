"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useCallback } from "react";
import { Header } from "@/components/layout/Header";
import { BottomNav } from "@/components/layout/BottomNav";
import { ActivityCard } from "./ActivityCard";
import { LocationPill } from "@/components/location/LocationPill";
import { useUserLocation } from "@/hooks/useUserLocation";
import type { Activity, Friendship, Notification, UserProfile } from "@/lib/supabase/types";

const ORANGE = "#F97316";

const categories = [
  { id: "all",     labelKo: "전체",      labelEn: "All" },
  { id: "offline", labelKo: "오프라인",  labelEn: "Offline" },
  { id: "online",  labelKo: "온라인",    labelEn: "Online" },
  { id: "study",   labelKo: "스터디",    labelEn: "Study" },
  { id: "other",   labelKo: "기타",      labelEn: "Other" },
];

const neonMap: Record<string, string> = {
  offline: "#F97316",
  online:  "#60A5FA",
  study:   "#C084FC",
  other:   "#A78BFA",
};

type Props = {
  locale: string;
  activities: Activity[];
  friends: Friendship[];
  notifications: Notification[];
  currentUser: UserProfile;
};

export function ActivityFeed({ locale, activities, friends, notifications, currentUser }: Props) {
  const isKo = locale === "ko";
  const searchParams = useSearchParams();
  const router = useRouter();

  const tab = searchParams.get("tab") ?? "public";
  const category = searchParams.get("category") ?? "all";

  const { city, loading, detectLocation, setCity, clearCity } = useUserLocation();

  const unreadCount = notifications.filter((n) => !n.read).length;
  const userInitial = currentUser.nickname[0];
  const friendIds = new Set(friends.map((f) => f.friend_id));

  /* ── 만료 필터 (모임 시작 후 auto_delete_hours 경과 시 제외) ── */
  const now = Date.now();
  const nonExpired = activities.filter((a) => {
    const expires = new Date(a.date).getTime() + a.auto_delete_hours * 3600 * 1000;
    return expires > now;
  });

  /* ── 필터링 ── */
  const byTab = tab === "friends"
    ? nonExpired.filter(
        (a) =>
          (a.visibility === "friends" || a.visibility === "close_friends") &&
          (friendIds.has(a.host_id) || a.host_id === currentUser.id)
      )
    : nonExpired.filter((a) => a.visibility === "public");

  const byLocation = city && city !== "전국"
    ? byTab.filter((a) => a.city === city || a.city === "전국")
    : byTab;

  const filtered =
    category === "all" ? byLocation : byLocation.filter((a) => a.category === category);

  const friendsCount = nonExpired.filter(
    (a) =>
      (a.visibility === "friends" || a.visibility === "close_friends") &&
      (friendIds.has(a.host_id) || a.host_id === currentUser.id)
  ).length;

  const setTab = useCallback((t: string) => {
    const p = new URLSearchParams(searchParams.toString());
    p.set("tab", t);
    p.delete("category");
    router.push(`/${locale}?${p.toString()}`);
  }, [searchParams, router, locale]);

  const setCategory = useCallback((c: string) => {
    const p = new URLSearchParams(searchParams.toString());
    if (c === "all") p.delete("category"); else p.set("category", c);
    router.push(`/${locale}?${p.toString()}`);
  }, [searchParams, router, locale]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header locale={locale} showLogo userInitial={userInitial} />

      <main className="flex-1 px-4 pb-24 md:px-8 md:pb-8 md:max-w-5xl md:mx-auto w-full">
        {/* 히어로 + 위치 */}
        <div className="pt-5 pb-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="text-2xl font-black text-foreground leading-tight">
                {isKo ? "지금 뭐해?" : "What's up?"}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                {city && city !== "전국"
                  ? isKo ? `${city} 근처 모임을 찾고 있어요` : `Showing activities near ${city}`
                  : isKo ? "같이 놀 사람을 찾아보세요" : "Find someone to hang out with"}
              </p>
            </div>

            <LocationPill
              city={city}
              loading={loading}
              onDetect={detectLocation}
              onSelect={setCity}
              onClear={clearCity}
              locale={locale}
            />
          </div>

          {/* 감지 실패 시 안내 */}
          {!city && !loading && (
            <button
              onClick={detectLocation}
              className="mt-3 flex items-center gap-1.5 text-[12px] font-semibold px-3 py-1.5 rounded-full border border-dashed"
              style={{ borderColor: `${ORANGE}60`, color: ORANGE, background: `${ORANGE}10` }}
            >
              📍 {isKo ? "내 위치 기반으로 보기" : "Show near me"}
            </button>
          )}
        </div>

        {/* 탭 */}
        <div className="flex gap-0 border-b border-border/40 mb-5">
          {[
            { id: "public",  labelKo: "전체",  labelEn: "Public",  descKo: "모두에게 공개", descEn: "Everyone" },
            { id: "friends", labelKo: `친구${friendsCount > 0 ? ` (${friendsCount})` : ""}`, labelEn: `Friends${friendsCount > 0 ? ` (${friendsCount})` : ""}`, descKo: "친구 모집글만", descEn: "Friends only" },
          ].map((t) => {
            const isActive = tab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="flex-1 text-center pb-3 transition-all"
                style={{ borderBottom: isActive ? `2px solid ${ORANGE}` : "2px solid transparent", marginBottom: -1 }}
              >
                <span className="text-[14px] font-bold block"
                  style={{ color: isActive ? ORANGE : undefined }}>
                  {isKo ? t.labelKo : t.labelEn}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  {isKo ? t.descKo : t.descEn}
                </span>
              </button>
            );
          })}
        </div>

        {/* 카테고리 칩 */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide -mx-4 px-4">
          {categories.map((cat) => {
            const isActive = category === cat.id;
            const neon = neonMap[cat.id];
            return (
              <button
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className="shrink-0 px-4 py-1.5 rounded-full text-[12px] font-semibold transition-all border"
                style={isActive
                  ? { background: neon ? `${neon}20` : `${ORANGE}20`, color: neon ?? ORANGE, borderColor: neon ?? ORANGE }
                  : { background: "transparent", color: "var(--muted-foreground)", borderColor: "var(--border)" }
                }
              >
                {isKo ? cat.labelKo : cat.labelEn}
              </button>
            );
          })}
        </div>

        {/* 위치 필터 활성 표시 */}
        {city && city !== "전국" && (
          <div className="flex items-center gap-2 mb-3 px-1">
            <span className="text-[12px] text-muted-foreground">
              📍 <span className="font-bold" style={{ color: ORANGE }}>{city}</span>
              {isKo ? " 지역 모임만 표시 중" : " only"}
            </span>
            <button
              onClick={clearCity}
              className="text-[11px] underline text-muted-foreground"
            >
              {isKo ? "전체 보기" : "Show all"}
            </button>
          </div>
        )}

        {/* 리스트 */}
        {tab === "friends" && friendIds.size === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-4 border border-border/30">
              <span className="text-3xl">👥</span>
            </div>
            <p className="text-base font-bold text-foreground mb-1">
              {isKo ? "아직 친구가 없어요" : "No friends yet"}
            </p>
            <p className="text-sm text-muted-foreground mb-5">
              {isKo ? "친구를 추가하면 친구의 모집글을 볼 수 있어요" : "Add friends to see their activities"}
            </p>
            <a href={`/${locale}/friends`}
              className="px-6 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ background: ORANGE }}>
              {isKo ? "친구 추가하기" : "Add Friends"}
            </a>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-16 h-16 rounded-2xl bg-card flex items-center justify-center mb-4 border border-border/30">
              <span className="text-3xl">🗺️</span>
            </div>
            <p className="text-base font-bold text-foreground mb-1">
              {city && city !== "전국"
                ? isKo ? `${city}엔 아직 모임이 없어요` : `No activities in ${city} yet`
                : isKo ? "모집 중인 활동이 없어요" : "No activities right now"}
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              {city && city !== "전국"
                ? isKo ? "다른 지역을 선택하거나 첫 모임을 만들어보세요!" : "Try another city or create the first one!"
                : isKo ? "첫 번째로 활동을 만들어보세요!" : "Be the first to create one!"}
            </p>
            {city && city !== "전국" && (
              <button onClick={clearCity}
                className="px-5 py-2 rounded-xl text-sm font-bold text-white"
                style={{ background: ORANGE }}>
                {isKo ? "전국 모임 보기" : "Show all cities"}
              </button>
            )}
          </div>
        ) : (
          <div className="space-y-4 md:grid md:grid-cols-2 md:gap-4 md:space-y-0">
            {filtered.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} locale={locale} />
            ))}
          </div>
        )}
      </main>

      {/* FAB — 모바일만 표시 */}
      <a href={`/${locale}/create`}
        className="md:hidden fixed bottom-24 right-5 z-40 w-14 h-14 rounded-2xl shadow-xl flex items-center justify-center text-2xl font-black transition-transform active:scale-95 hover:scale-105"
        style={{ background: ORANGE, color: "white", boxShadow: `0 0 20px ${ORANGE}50` }}>
        +
      </a>

      <BottomNav locale={locale} unreadCount={unreadCount} />
    </div>
  );
}
