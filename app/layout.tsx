import type { Metadata, Viewport } from "next";
import "./globals.css";
import PWARegister from "./components/PWARegister";
import PushNotifications from "./components/PushNotifications";

export const metadata: Metadata = {
  title: {
    default: "EXAMHUB | Your Exam. Your Future. Your Success.",
    template: "%s | EXAMHUB",
  },
  description:
    "Prepare smarter for JAMB, WAEC and NECO with CBT practice, personalised learning and your AI Exam Coach.",
  applicationName: "EXAMHUB",
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "EXAMHUB",
  },
  icons: {
    icon: "/icon.svg",
    apple: "/icon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#6D28D9",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <PWARegister />
        <PushNotifications />
        {children}
      </body>
    </html>
  );
}
