import type { Metadata } from "next";
import { Ubuntu, JetBrains_Mono } from "next/font/google";
import { SITE } from "@/lib/constants";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemeHotkey } from "@/components/theme-hotkey";
import { CommandMenu } from "@/components/command-menu";
import { Toaster } from "react-hot-toast";

const ubuntu = Ubuntu({
  variable: "--font-ubuntu",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: "feature101 - Full-stack features. Copy. Paste. Ship.",
  description:
    "Production-ready primitives for auth, payments, AI, and engagement — not UI components. Full-stack features with hooks, server actions, and database schemas you own.",
  openGraph: {
    title: "feature101",
    description: "Full-stack features. Copy. Paste. Ship.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "feature101 - Full-stack features. Copy. Paste. Ship.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "feature101 - Full-stack features. Copy. Paste. Ship.",
    description: "One command. You own the code.",
    images: ["/opengraph-image"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${ubuntu.variable} ${jetbrainsMono.variable} min-h-screen bg-background font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <ThemeHotkey />
          <CommandMenu />
          <Toaster
            position="top-center"
            toastOptions={{
              style: {
                background: "var(--card)",
                color: "var(--card-foreground)",
                border: "1px solid var(--border)",
                fontSize: "0.875rem",
              },
            }}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
