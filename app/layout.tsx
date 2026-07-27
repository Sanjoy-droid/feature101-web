import type { Metadata } from "next";
import { Ubuntu, JetBrains_Mono } from "next/font/google";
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
  metadataBase: new URL("https://www.feature101.dev"),
  title: "feature101 - Full-stack features for your app",
  description:
    "Production-ready primitives for likes, bookmarks, comments, and more. Not UI components — complete features with hooks, server actions, and database schemas.",
  openGraph: {
    title: "feature101",
    description:
      "Production-ready full-stack features, not just UI components.",
    url: "https://www.feature101.dev",
    siteName: "feature101",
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
    description: "Production-ready full-stack primitives.",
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
