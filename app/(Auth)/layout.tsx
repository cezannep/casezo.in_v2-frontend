import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import GuestRoute from "../components/common/GuestRoute";
import "./../globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Casezo.in",
  description: "Legal Practice Management Platform",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <GuestRoute>
      <main className="min-h-screen">{children}</main>
    </GuestRoute>
  );
}
