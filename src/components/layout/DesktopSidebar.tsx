"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, PlusSquare, Users, Bell, User, Settings } from "lucide-react";
import { AppLogo } from "./AppLogo";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const ORANGE = "#F97316";

type NavItem = {
  href: string;
  icon: React.ElementType;
  labelKo: string;
  labelEn: string;
  isHome?: boolean;
};

const navItems: NavItem[] = [
  { href: "",               icon: Home,       labelKo: "홈",      labelEn: "Home",    isHome: true },
  { href: "/friends",       icon: Users,      labelKo: "친구",    labelEn: "Friends" },
  { href: "/notifications", icon: Bell,       labelKo: "알림",    labelEn: "Alerts" },
  { href: "/my",            icon: User,       labelKo: "내 활동", labelEn: "My" },
];

type Props = {
  locale: string;
  userInitial?: string;
  unreadCount?: number;
};

export function DesktopSidebar({ locale, userInitial = "U", unreadCount = 0 }: Props) {
  const pathname = usePathname();

  const isActive = (item: NavItem) => {
    const full = `/${locale}${item.href}`;
    return item.isHome
      ? pathname === `/${locale}` || pathname === `/${locale}/`
      : pathname.startsWith(full);
  };

  return (
    <header
      className="hidden md:flex items-center fixed top-0 left-0 right-0 z-50 border-b h-16 px-6 gap-6"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      {/* 로고 */}
      <AppLogo locale={locale} size="sm" />

      {/* 구분선 */}
      <div className="w-px h-6 bg-border/60" />

      {/* 네비게이션 */}
      <nav className="flex items-center gap-1 flex-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item);
          const label = locale === "ko" ? item.labelKo : item.labelEn;
          const href = `/${locale}${item.href}`;

          return (
            <Link
              key={item.href}
              href={href}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all relative"
              style={active
                ? { background: `${ORANGE}18`, color: ORANGE, fontWeight: 700 }
                : { color: "var(--muted-foreground)" }
              }
            >
              <div className="relative">
                <Icon size={17} />
                {item.href === "/notifications" && unreadCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-black"
                    style={{ background: ORANGE, color: "white" }}>
                    {unreadCount > 9 ? "9+" : unreadCount}
                  </span>
                )}
              </div>
              <span>{label}</span>
            </Link>
          );
        })}
      </nav>

      {/* 우측: 만들기 + 설정 + 프로필 */}
      <div className="flex items-center gap-2 ml-auto">
        <Link href={`/${locale}/create`}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold transition-all active:scale-95"
          style={{ background: ORANGE, color: "white", boxShadow: `0 0 10px ${ORANGE}40` }}>
          <PlusSquare size={16} />
          {locale === "ko" ? "만들기" : "Create"}
        </Link>

        <Link href={`/${locale}/settings`}
          className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors">
          <Settings size={18} />
        </Link>

        <Link href={`/${locale}/my`}>
          <Avatar className="h-8 w-8 cursor-pointer">
            <AvatarFallback className="text-sm font-bold"
              style={{ background: `${ORANGE}30`, color: ORANGE }}>
              {userInitial}
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
