import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ReduxProvider } from "@/store";
import AppShell from "@/components/AppShell";
import PerformanceMonitor from "@/components/PerformanceMonitor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Premium Ethnic Wear - Sarees, Anarkali & Traditional Clothing",
  description:
    "Shop premium quality ethnic wear including handwoven sarees, Anarkali sets, and traditional clothing. Free shipping on orders above ₹2500.",
  keywords: [
    "ethnic wear",
    "sarees",
    "anarkali",
    "traditional clothing",
    "handwoven",
    "cotton silk",
  ],
  authors: [{ name: "Your Store Name" }],
  robots: "index, follow",
  openGraph: {
    title: "Premium Ethnic Wear - Traditional Clothing Store",
    description:
      "Discover beautiful handwoven sarees and traditional ethnic wear with free shipping.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <PerformanceMonitor>
          <ReduxProvider>
            <AppShell>{children}</AppShell>
          </ReduxProvider>
        </PerformanceMonitor>
      </body>
    </html>
  );
}
