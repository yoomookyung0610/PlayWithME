"use client";

import React from "react";
import Link from "next/link";
import { Settings } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { AppLogo } from "./AppLogo";

type HeaderProps = {
  locale: string;
  title?: string;
  showLogo?: boolean;
  userInitial?: string;
};

export function Header({
  locale,
  title,
  showLogo = false,
  userInitial = "U",
}: HeaderProps) {
  return (
    <header className="md:hidden sticky top-0 z-40 border-b" style={{ background: "var(--background)", borderColor: "var(--border)" }}>
      <div className="max-w-md mx-auto flex items-center justify-between h-14 px-4">
        {showLogo ? (
          <AppLogo locale={locale} size="sm" />
        ) : (
          <h1 className="text-base font-bold text-foreground">{title}</h1>
        )}

        <div className="flex items-center gap-1.5">
          <Link href={`/${locale}/settings`}>
            <button className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition-colors">
              <Settings size={20} />
            </button>
          </Link>
          <Link href={`/${locale}/my`}>
            <Avatar className="h-8 w-8 cursor-pointer ring-2 transition-all"
              style={{ "--tw-ring-color": "#22C55E40" } as React.CSSProperties}>
              <AvatarFallback className="text-sm font-bold"
                style={{ background: "#F9731630", color: "#F97316" }}>
                {userInitial}
              </AvatarFallback>
            </Avatar>
          </Link>
        </div>
      </div>
    </header>
  );
}
