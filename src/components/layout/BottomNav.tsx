"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusCircle, Users, Bell, User } from "lucide-react";
import { cn } from "@/lib/utils";

type NavItem = {
  href: string;
  icon: React.ElementType;
  labelKo: string;
  labelEn: string;
};

const navItems: NavItem[] = [
  { href: "", icon: Home, labelKo: "홈", labelEn: "Home" },
  { href: "/create", icon: PlusCircle, labelKo: "만들기", labelEn: "Create" },
  { href: "/friends", icon: Users, labelKo: "친구", labelEn: "Friends" },
  { href: "/notifications", icon: Bell, labelKo: "알림", labelEn: "Alerts" },
  { href: "/my", icon: User, labelKo: "내 활동", labelEn: "My" },
];

export function BottomNav({
  locale,
  unreadCount = 0,
}: {
  locale: string;
  unreadCount?: number;
}) {
  const pathname = usePathname();

  const NEON = "#F97316";

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 border-t pb-safe"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}>
      <div className="max-w-md mx-auto flex items-center justify-around h-16">
        {navItems.map((item) => {
          const href = `/${locale}${item.href}`;
          const isHome = item.href === "";
          const isActive = isHome
            ? pathname === `/${locale}` || pathname === `/${locale}/`
            : pathname.startsWith(`/${locale}${item.href}`);
          const Icon = item.icon;
          const label = locale === "ko" ? item.labelKo : item.labelEn;

          return (
            <Link
              key={item.href}
              href={href}
              className={cn("flex flex-col items-center gap-1 px-3 py-2 rounded-xl transition-all")}
            >
              <div className="relative">
                <Icon
                  size={22}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  style={{ color: isActive ? NEON : undefined }}
                  className={cn(!isActive && "text-muted-foreground", "transition-all", isActive && "drop-shadow-[0_0_6px_#22C55E80]")}
                />
                {item.href === "/notifications" && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 text-[10px] font-bold rounded-full min-w-4 h-4 flex items-center justify-center px-1"
                    style={{ background: NEON, color: "black" }}>
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </div>
              <span className={cn("text-[10px] font-medium transition-all", isActive ? "" : "text-muted-foreground")}
                style={isActive ? { color: NEON } : undefined}>
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
