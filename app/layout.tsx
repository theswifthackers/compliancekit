import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";

const bungee = localFont({
  src: "../public/Bungee_Shade/BungeeShade-Regular.ttf",
  display: "swap",
  variable: "--font-bungee",
  weight: "400",
});

const newsreader = localFont({
  src: [
    {
      path: "../public/Newsreader/Newsreader-VariableFont_opsz,wght.ttf",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "../public/Newsreader/Newsreader-Italic-VariableFont_opsz,wght.ttf",
      style: "italic",
      weight: "200 800",
    },
  ],
  display: "swap",
  variable: "--font-newsreader",
});

export const metadata: Metadata = {
  title: { default: "ComplianceKit", template: "%s · ComplianceKit" },
  description: "Create clear, configurable privacy policies and terms locally in your browser with ComplianceKit.",
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className={`${bungee.variable} ${newsreader.variable} min-h-full antialiased`}>
        <TooltipProvider>{children}<Toaster richColors /></TooltipProvider>
      </body>
    </html>
  );
}
