import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { DesktopSidebar } from "@/components/layout/DesktopSidebar";
import { routing } from "@/i18n/routing";
import { Toaster } from "@/components/ui/sonner";
import { mockCurrentUser, mockNotifications } from "@/lib/mock-data";
import "../globals.css";

const geist = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "놀자고",
  description: "같이 놀 사람 찾기",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "ko" | "en")) {
    notFound();
  }

  const messages = await getMessages();
  const unreadCount = mockNotifications.filter((n) => !n.read).length;
  const userInitial = mockCurrentUser.nickname[0];

  return (
    <html lang={locale} suppressHydrationWarning className={geist.variable}>
      <body className="min-h-screen bg-background antialiased" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          disableTransitionOnChange
          nonce=""
        >
          <NextIntlClientProvider messages={messages}>
            {/* 모바일: max-w-md 중앙 정렬 / 데스크톱: 사이드바 + 넓은 콘텐츠 */}
            <div className="flex min-h-screen">
              <DesktopSidebar
                locale={locale}
                userInitial={userInitial}
                unreadCount={unreadCount}
              />
              {/* 모바일: 전체 너비 중앙 정렬 / 데스크톱: flex-1 */}
              <div className="flex-1 min-w-0 max-w-md mx-auto md:max-w-none md:mx-0 md:pt-16 relative">
                {children}
              </div>
            </div>
            <Toaster position="top-center" richColors />
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
