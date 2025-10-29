import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "糊涂娃 - Android技术专家 | AI智能体开发者",
  description: "10年Android技术开发经验，专注于AI编程和AI智能体。担任大厂程序员，致力于推动 AI 与技术融合发展。",
  keywords: "Android, AI编程, AI智能体, 技术专家, 糊涂娃",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
