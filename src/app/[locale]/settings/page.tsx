"use client";

import { useParams, useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { ChevronLeft, Sun, Moon, Monitor, LogOut, User } from "lucide-react";
import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { BottomNav } from "@/components/layout/BottomNav";
import { cn } from "@/lib/utils";

export default function SettingsPage() {
  const params = useParams();
  const router = useRouter();
  const locale = params.locale as string;
  const isKo = locale === "ko";
  const { theme, setTheme } = useTheme();

  const themeOptions = [
    { id: "light", icon: Sun, labelKo: "라이트", labelEn: "Light" },
    { id: "dark", icon: Moon, labelKo: "다크", labelEn: "Dark" },
    { id: "system", icon: Monitor, labelKo: "시스템", labelEn: "System" },
  ];

  const switchLocale = (newLocale: string) => {
    const currentPath = window.location.pathname;
    const newPath = currentPath.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-40 bg-background/80 backdrop-blur-md border-b border-border/50">
        <div className="max-w-md mx-auto flex items-center h-14 px-4 gap-3">
          <button
            onClick={() => router.back()}
            className="p-1.5 rounded-full hover:bg-muted transition-colors"
          >
            <ChevronLeft size={22} />
          </button>
          <h1 className="font-bold text-lg">{isKo ? "설정" : "Settings"}</h1>
        </div>
      </header>

      <main className="flex-1 px-4 py-4 pb-24 space-y-3">
        {/* Theme */}
        <div className="bg-card rounded-2xl p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {isKo ? "테마" : "Theme"}
          </p>
          <div className="grid grid-cols-3 gap-2">
            {themeOptions.map((opt) => {
              const Icon = opt.icon;
              const isActive = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  onClick={() => setTheme(opt.id)}
                  className={cn(
                    "flex flex-col items-center gap-2 py-4 rounded-xl border-2 transition-all",
                    isActive
                      ? "border-primary bg-primary/5"
                      : "border-transparent bg-muted hover:border-border"
                  )}
                >
                  <Icon
                    size={22}
                    className={isActive ? "text-primary" : "text-muted-foreground"}
                  />
                  <span
                    className={cn(
                      "text-[12px] font-semibold",
                      isActive ? "text-primary" : "text-foreground"
                    )}
                  >
                    {isKo ? opt.labelKo : opt.labelEn}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Language */}
        <div className="bg-card rounded-2xl p-4">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            {isKo ? "언어" : "Language"}
          </p>
          <div className="grid grid-cols-2 gap-2">
            {[
              { id: "ko", label: "한국어", emoji: "🇰🇷" },
              { id: "en", label: "English", emoji: "🇺🇸" },
            ].map((lang) => (
              <button
                key={lang.id}
                onClick={() => switchLocale(lang.id)}
                className={cn(
                  "flex items-center justify-center gap-2 py-3 rounded-xl border-2 transition-all",
                  locale === lang.id
                    ? "border-primary bg-primary/5"
                    : "border-transparent bg-muted hover:border-border"
                )}
              >
                <span className="text-lg">{lang.emoji}</span>
                <span
                  className={cn(
                    "text-[13px] font-semibold",
                    locale === lang.id ? "text-primary" : "text-foreground"
                  )}
                >
                  {lang.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Account */}
        <div className="bg-card rounded-2xl overflow-hidden">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-4 pt-4 pb-2">
            {isKo ? "계정" : "Account"}
          </p>

          <Link
            href={`/${locale}/my`}
            className="flex items-center gap-3 px-4 py-3.5 hover:bg-muted transition-colors"
          >
            <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
              <User size={18} className="text-primary" />
            </div>
            <span className="font-medium text-foreground text-sm">
              {isKo ? "프로필 편집" : "Edit Profile"}
            </span>
          </Link>

          <Separator />

          <button
            onClick={() => alert(isKo ? "로그아웃 (데모)" : "Logout (Demo)")}
            className="flex items-center gap-3 px-4 py-3.5 hover:bg-muted transition-colors w-full text-left"
          >
            <div className="w-9 h-9 rounded-xl bg-destructive/10 flex items-center justify-center">
              <LogOut size={18} className="text-destructive" />
            </div>
            <span className="font-medium text-destructive text-sm">
              {isKo ? "로그아웃" : "Log out"}
            </span>
          </button>
        </div>

        {/* App info */}
        <div className="text-center pt-2 pb-4">
          <p className="text-xs text-muted-foreground">놀자고 v0.1.0</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {isKo ? "같이 놀 사람, 여기서 찾아요 🎉" : "Find someone to hang out with 🎉"}
          </p>
        </div>
      </main>

      <BottomNav locale={locale} />
    </div>
  );
}
