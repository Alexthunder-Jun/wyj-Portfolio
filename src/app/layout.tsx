import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import profileData from "../../data/profile.json";
import type { Profile } from "@/types";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const profile: Profile = profileData as Profile;

export const metadata: Metadata = {
  title: `${profile.name} - 个人作品集`,
  description: profile.title,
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
        <Sidebar profile={profile} />
        <main className="pt-14 lg:pt-0 lg:pl-72">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 py-10">
            {children}
          </div>
        </main>
      </body>
    </html>
  );
}
