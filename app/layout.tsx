import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KTVerse | Two Journeys. One Universe.",
  description: "An unofficial fan community celebrating Thanuja Puttaswamy and Kalyan Padala.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
