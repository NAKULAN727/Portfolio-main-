import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nakulan | Portfolio",
  description: "Full-stack developer & competitive programmer",
  icons: {
    icon: "/logo.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
