"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { BottomNav } from "@/components/layout/BottomNav";

const categories = [
  { id: "offline", labelKo: "오프라인", labelEn: "Offline", emoji: "🏃" },
  { id: "online", labelKo: "온라인", labelEn: "Online", emoji: "🎮" },
  { id: "study", labelKo: "스터디", labelEn: "Study", emoji: "📚" },
  { id: "other", labelKo: "기타", labelEn: "Other", emoji: "✨" },
];

const visibilityOptions = [
  { id: "public", labelKo: "전체 공개", labelEn: "Public", emoji: "🌐" },
  { id: "friends", labelKo: "친구만", labelEn: "Friends Only", emoji: "👥" },
  { id: "close_friends", labelKo: "친한친구만", labelEn: "Close Friends", emoji: "⭐" },
];

const joinTypeOptions = [
  { id: "auto", labelKo: "자동 참가", labelEn: "Auto Join", emoji: "⚡", descKo: "신청하면 바로 참가", descEn: "Join immediately" },
  { id: "approval", labelKo: "승인 필요", labelEn: "Approval Required", emoji: "✋", descKo: "내가 직접 승인", descEn: "I approve each request" },
];

export default function CreatePage() {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const isKo = locale === "ko";

  const [form, setForm] = useState({
    title: "",
    category: "offline",
    description: "",
    location: "",
    date: "",
    maxParticipants: 4,
    visibility: "public",
    joinType: "auto",
    autoDeleteHours: 1,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim()) {
      toast.error(isKo ? "제목을 입력해주세요" : "Please enter a title");
      return;
    }
    if (!form.date) {
      toast.error(isKo ? "날짜를 선택해주세요" : "Please select a date");
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    toast.success(isKo ? "활동이 만들어졌어요! 🎉" : "Activity created! 🎉");
    setTimeout(() => router.push(`/${locale}`), 1000);
  };

  const sectionClass = "bg-card rounded-2xl p-4 mb-3";
  const labelClass = "text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 block";

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b" style={{ background: "var(--background)", borderColor: "var(--border)" }}>
        <div className="max-w-md mx-auto flex items-center h-14 px-4 gap-3">
          <Link href={`/${locale}`} className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground hover:text-foreground">
            <ChevronLeft size={20} />
          </Link>
          <h1 className="font-bold text-base text-foreground">
            {isKo ? "활동 만들기" : "Create Activity"}
          </h1>
        </div>
      </header>

      <form onSubmit={handleSubmit} className="flex-1 px-4 py-4 pb-32 space-y-1 md:max-w-2xl md:mx-auto md:px-0">
        {/* Title */}
        <div className={sectionClass}>
          <Label className={labelClass}>
            {isKo ? "활동 제목" : "Title"} *
          </Label>
          <Input
            placeholder={isKo ? "어떤 활동인지 알려주세요" : "What are you doing?"}
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="border-0 bg-muted rounded-xl text-base font-medium focus-visible:ring-1 focus-visible:ring-primary"
            maxLength={50}
          />
          <p className="text-[11px] text-muted-foreground text-right mt-1">
            {form.title.length}/50
          </p>
        </div>

        {/* Category */}
        <div className={sectionClass}>
          <Label className={labelClass}>{isKo ? "카테고리" : "Category"}</Label>
          <div className="grid grid-cols-4 gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setForm({ ...form, category: cat.id })}
                className={cn(
                  "flex flex-col items-center gap-1.5 py-3 rounded-xl border-2 transition-all",
                  form.category === cat.id
                    ? "border-primary bg-primary/5"
                    : "border-transparent bg-muted hover:border-border"
                )}
              >
                <span className="text-xl">{cat.emoji}</span>
                <span className="text-[11px] font-semibold text-foreground">
                  {isKo ? cat.labelKo : cat.labelEn}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div className={sectionClass}>
          <Label className={labelClass}>
            {isKo ? "활동 소개" : "Description"}
          </Label>
          <Textarea
            placeholder={
              isKo
                ? "활동에 대해 자세히 알려주세요"
                : "Tell us more about this activity"
            }
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="border-0 bg-muted rounded-xl min-h-24 resize-none focus-visible:ring-1 focus-visible:ring-primary"
            maxLength={500}
          />
          <p className="text-[11px] text-muted-foreground text-right mt-1">
            {form.description.length}/500
          </p>
        </div>

        {/* Date & Location row */}
        <div className={sectionClass}>
          <Label className={labelClass}>
            {isKo ? "날짜 & 시간" : "Date & Time"} *
          </Label>
          <Input
            type="datetime-local"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="border-0 bg-muted rounded-xl focus-visible:ring-1 focus-visible:ring-primary"
          />

          {(form.category === "offline" || form.category === "other") && (
            <>
              <Label className={cn(labelClass, "mt-4")}>
                {isKo ? "장소" : "Location"}
              </Label>
              <Input
                placeholder={isKo ? "만날 장소를 입력해주세요" : "Where will you meet?"}
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="border-0 bg-muted rounded-xl focus-visible:ring-1 focus-visible:ring-primary"
              />
            </>
          )}
        </div>

        {/* Max participants */}
        <div className={sectionClass}>
          <Label className={labelClass}>
            {isKo ? "최대 인원" : "Max Participants"}
          </Label>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, maxParticipants: Math.max(2, form.maxParticipants - 1) })
              }
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground font-bold text-lg transition-all"
            >
              −
            </button>
            <span className="text-2xl font-black text-foreground w-12 text-center">
              {form.maxParticipants}
            </span>
            <button
              type="button"
              onClick={() =>
                setForm({ ...form, maxParticipants: Math.min(50, form.maxParticipants + 1) })
              }
              className="w-10 h-10 rounded-full bg-muted hover:bg-primary hover:text-primary-foreground font-bold text-lg transition-all"
            >
              +
            </button>
            <span className="text-muted-foreground text-sm">
              {isKo ? "명" : "people"}
            </span>
          </div>
        </div>

        {/* Visibility */}
        <div className={sectionClass}>
          <Label className={labelClass}>
            {isKo ? "공개 범위" : "Visibility"}
          </Label>
          <div className="space-y-2">
            {visibilityOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setForm({ ...form, visibility: opt.id })}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left",
                  form.visibility === opt.id
                    ? "border-primary bg-primary/5"
                    : "border-transparent bg-muted hover:border-border"
                )}
              >
                <span className="text-xl">{opt.emoji}</span>
                <span className="font-semibold text-foreground text-sm">
                  {isKo ? opt.labelKo : opt.labelEn}
                </span>
                {form.visibility === opt.id && (
                  <span className="ml-auto text-primary">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Join type */}
        <div className={sectionClass}>
          <Label className={labelClass}>
            {isKo ? "참가 방식" : "Join Type"}
          </Label>
          <div className="space-y-2">
            {joinTypeOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setForm({ ...form, joinType: opt.id })}
                className={cn(
                  "w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left",
                  form.joinType === opt.id
                    ? "border-primary bg-primary/5"
                    : "border-transparent bg-muted hover:border-border"
                )}
              >
                <span className="text-xl">{opt.emoji}</span>
                <div>
                  <p className="font-semibold text-foreground text-sm">
                    {isKo ? opt.labelKo : opt.labelEn}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    {isKo ? opt.descKo : opt.descEn}
                  </p>
                </div>
                {form.joinType === opt.id && (
                  <span className="ml-auto text-primary">✓</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 자동삭제 시간 */}
        <div className={sectionClass}>
          <Label className={labelClass}>
            {isKo ? "자동 삭제" : "Auto-delete"}
          </Label>
          <p className="text-[12px] text-muted-foreground mb-3">
            {isKo
              ? "모임 시작 후 설정한 시간이 지나면 자동으로 삭제돼요"
              : "Activity will be automatically deleted after the set time"}
          </p>
          <div className="grid grid-cols-6 gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setForm({ ...form, autoDeleteHours: h })}
                className="flex flex-col items-center py-2.5 rounded-xl border-2 transition-all"
                style={form.autoDeleteHours === h
                  ? { borderColor: "#F97316", background: "#F9731620", color: "#F97316" }
                  : { borderColor: "transparent", background: "var(--muted)", color: "var(--muted-foreground)" }
                }
              >
                <span className="text-base font-black">{h}</span>
                <span className="text-[9px] font-semibold">{isKo ? "시간" : "hr"}</span>
              </button>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[12px] px-1"
            style={{ color: "#F97316" }}>
            <span>⏱</span>
            <span>
              {isKo
                ? `모임 시작 후 ${form.autoDeleteHours}시간 뒤 자동 삭제`
                : `Auto-deletes ${form.autoDeleteHours}h after activity starts`}
            </span>
          </div>
        </div>

        {/* Submit */}
        <div className="fixed bottom-16 left-0 right-0 px-4 pb-2 z-40">
          <div className="max-w-md mx-auto">
            <Button
              type="submit"
              disabled={loading}
              className="w-full py-4 rounded-2xl text-[15px] font-bold h-auto shadow-lg"
            >
              {loading
                ? (isKo ? "만드는 중..." : "Creating...")
                : isKo
                ? "🎉 활동 만들기"
                : "🎉 Create Activity"}
            </Button>
          </div>
        </div>
      </form>

      <BottomNav locale={locale} />
    </div>
  );
}
