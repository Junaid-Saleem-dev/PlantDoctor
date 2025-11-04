import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { RouteTransition } from "@/components/route-transition";
import { BottomNav } from "@/components/bottom-nav";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Plant Doctor",
  description: "Diagnose plant issues, get care routines, and track health.",
  applicationName: "Plant Doctor",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E8F5E9" },
    { media: "(prefers-color-scheme: dark)", color: "#0D1F14" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased min-h-dvh focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--pd-secondary)]`}
        >
        <ThemeProvider>
          <div className="fixed inset-0 -z-10 dark:hidden pd-gradient" />
          <div className="fixed inset-0 -z-10 hidden dark:block pd-gradient-dark" />
          <RouteTransition>{children}</RouteTransition>
          <BottomNav />
        </ThemeProvider>
      </body>
    </html>
  );
}
