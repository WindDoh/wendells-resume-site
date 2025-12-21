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
  title: "Wendell Barnes | Engineering Enterprise Capacity",
  description: "Group Manager, DT/DI at Adobe. Leading high-performing teams to turn 'what if' into 'automated' via AI-first architecture.",
  keywords: ["Wendell Barnes", "Adobe", "AI", "Automation", "Engineering Manager", "DT/DI"],
  authors: [{ name: "Wendell Barnes" }],
  openGraph: {
    title: "Wendell Barnes | Engineering Enterprise Capacity",
    description: "Group Manager, DT/DI at Adobe. Leading high-performing teams to turn 'what if' into 'automated' via AI-first architecture.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-zinc-950 text-zinc-100 min-h-screen`}
      >
        {children}
      </body>
    </html>
  );
}
