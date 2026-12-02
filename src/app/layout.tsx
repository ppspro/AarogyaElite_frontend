import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { PublicStateProvider } from "@/components/public-state";
import "./globals.css";
import "./public.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "AarogyaElite | Private Medical Care in India",
  description: "Personal medical coordination, specialist access and travel support for international patients in India.",
  icons: {
    icon: "/figma/faviconae.jpeg",
    shortcut: "/figma/faviconae.jpeg",
    apple: "/figma/faviconae.jpeg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body>
        <PublicStateProvider>{children}</PublicStateProvider>
      </body>
    </html>
  );
}
