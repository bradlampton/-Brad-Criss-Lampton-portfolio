import "./globals.css";
import type { Metadata } from "next";
import { profile } from "@/data/profile";

export const metadata: Metadata = { title: `${profile.name} | Portfolio`, description: profile.tagline };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-950 text-white antialiased">{children}</body>
    </html>
  );
}
