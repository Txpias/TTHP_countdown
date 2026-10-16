import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/header";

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
    "Seuraa kuinka monta päivää on jäljellä ennen kuin Rukalla räjähtää!",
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
      <head>
       <script
          dangerouslySetInnerHTML={{
            __html: `
              if ("scrollRestoration" in history) {
                history.scrollRestoration = "manual";
              }
            `,
          }}
        />
      </head>
      <body className="flex min-h-svh flex-col bg-background text-foreground">
        <Header />
        <main className="flex flex-1 items-center justify-center p-5">
          {children}
        </main>
      </body>
    </html>
  );
}
