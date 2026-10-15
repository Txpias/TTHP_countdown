import type { Metadata, Viewport } from "next";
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
  title: "Ensilumet Countdown",
  description:
    "Hyvät asiat ovat odottamisen arvoisia. Laske kanssamme aikaa Plazan seuraavaan lukuun.",
  applicationName: "Ruka ensilumet Countdown",
  icons: {
    icon: "/tthp-logo.svg",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fi"
      className={`dark scheme-dark ${geistSans.variable} ${geistMono.variable} h-full font-sans antialiased`}
    >
      <body className="min-h-full flex-col bg-background text-foreground">{children}</body>
    </html>
  );
}
