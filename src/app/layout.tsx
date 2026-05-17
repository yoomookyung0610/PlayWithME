import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "놀자고",
  description: "같이 놀 사람 찾기",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
