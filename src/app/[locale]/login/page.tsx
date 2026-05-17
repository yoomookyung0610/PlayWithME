"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { AppLogo } from "@/components/layout/AppLogo";

export default function LoginPage() {
  const params = useParams();
  const locale = params.locale as string;
  const isKo = locale === "ko";

  const handleKakaoLogin = () => {
    alert(
      isKo
        ? "카카오 로그인은 Supabase 연결 후 이용 가능합니다.\n지금은 둘러보기로 계속할게요!"
        : "Kakao login requires Supabase setup.\nContinuing in demo mode!"
    );
  };

  const features = [
    { emoji: "🎮", ko: "활동 모집 & 참가", en: "Create & join activities", neon: "#FB923C" },
    { emoji: "👥", ko: "친구와 함께",       en: "Hang out with friends",    neon: "#60A5FA" },
    { emoji: "💬", ko: "참가자 채팅",       en: "Chat with participants",   neon: "#C084FC" },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-between px-6 py-12 md:justify-center md:gap-12"
      style={{ background: "var(--background)" }}>
      {/* Top */}
      <div className="flex-1 flex flex-col items-center justify-center text-center gap-7 w-full">
        <div className="flex flex-col items-center gap-3">
          {/* 그로우 링 */}
          <div className="relative flex items-center justify-center">
            <div className="absolute w-24 h-24 rounded-full opacity-20 blur-2xl"
              style={{ background: "#F97316" }} />
            <AppLogo locale={locale} size="lg" />
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            {isKo ? "같이 놀 사람, 여기서 찾아요" : "Find someone to hang out with"}
          </p>
        </div>

        <div className="space-y-2.5 w-full max-w-xs">
          {features.map((item) => (
            <div key={item.emoji}
              className="flex items-center gap-3 rounded-2xl px-4 py-3 border border-border/30"
              style={{ background: "var(--card)" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg shrink-0"
                style={{ background: `${item.neon}20` }}>
                {item.emoji}
              </div>
              <span className="text-sm font-semibold text-foreground">
                {isKo ? item.ko : item.en}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="w-full max-w-xs space-y-3 mt-8">
        <button
          onClick={handleKakaoLogin}
          className="w-full flex items-center justify-center gap-3 active:scale-95 transition-all font-bold py-4 rounded-2xl text-[15px]"
          style={{ background: "#FEE500", color: "#3C1E1E" }}
        >
          <span className="text-xl font-black leading-none">K</span>
          {isKo ? "카카오로 시작하기" : "Continue with Kakao"}
        </button>

        <Link href={`/${locale}`}
          className="block w-full text-center py-3.5 rounded-2xl text-sm font-semibold transition-all"
          style={{ border: "1px solid var(--border)", color: "var(--muted-foreground)" }}>
          {isKo ? "둘러보기 (데모)" : "Browse (Demo)"}
        </Link>

        <p className="text-center text-xs text-muted-foreground px-4">
          {isKo ? "로그인 시 서비스 이용약관에 동의합니다" : "By signing in, you agree to our Terms of Service"}
        </p>
      </div>
    </div>
  );
}
