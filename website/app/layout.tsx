import type { Metadata } from "next";
import { Suspense } from "react";
import localFont from "next/font/local";
import "./globals.css";
import "./catalogue.css";
import { LenisProvider } from "@/lib/lenis";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { WineFriendCursor } from "@/components/ui/WineFriendCursor";
import { Header } from "@/components/layout/Header";
import { HomeIntro } from "@/components/sections/HomeIntro";

const playfair = localFont({
  src: "../public/fonts/PlayfairDisplay-Variable.ttf",
  variable: "--font-playfair",
  display: "swap",
  weight: "400 900",
});

const inter = localFont({
  src: "../public/fonts/Inter-Variable.ttf",
  variable: "--font-inter",
  display: "swap",
  weight: "100 900",
});

const italianno = localFont({
  src: "../public/Italianno-Regular.ttf",
  variable: "--font-italianno",
  display: "swap",
  weight: "400",
});

const brandTitle = "Kamaltara Enterprises | Always in All Ways for the Wine Lovers";
const brandDescription =
  "Always in All Ways for the Wine Lovers. Wine Friend is a registered trademark of Nashik-based Kamaltara Enterprises, owned and operated by Manoj Jagtap. The company manufactures and imports wine products, offers customisation, and arranges Nashik winery tours.";

export const metadata: Metadata = {
  metadataBase: new URL("https://winefriend.in"),
  applicationName: "Kamaltara Enterprises",
  icons: {
    icon: [
      { url: "/kamaltara-favicon.png", type: "image/png", sizes: "48x48" },
      { url: "/kamaltara-favicon.ico", type: "image/x-icon", sizes: "any" },
    ],
    shortcut: "/kamaltara-favicon.ico",
    apple: "/kamaltara-favicon.png",
  },
  title: brandTitle,
  description: brandDescription,
  keywords: [
    "wine accessories",
    "wine products",
    "Nashik wine tours",
    "wine experiences",
    "business solutions",
    "Kamaltara Enterprises",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Kamaltara Enterprises",
    title: brandTitle,
    description: brandDescription,
    images: [
      {
        url: "/logo.png",
        width: 421,
        height: 293,
        alt: "Kamaltara Enterprises golden Wine Friend bottle emblem",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: brandTitle,
    description: brandDescription,
    images: ["/logo.png"],
  },
};

// A refresh (normal or hard) on any page starts the visit over: brand intro, then the home hero.
// It runs before first paint, so neither the old page nor the old scroll position is shown.
// Opening a link directly is not a refresh, so shared URLs still land on their own page.
const restartAtHomeOnReload = `(function () {
  var entry = performance.getEntriesByType("navigation")[0];
  if (!entry || entry.type !== "reload") return;
  history.scrollRestoration = "manual";
  if (location.pathname !== "/") {
    document.documentElement.style.visibility = "hidden";
    location.replace("/");
    return;
  }
  if (location.hash || location.search) history.replaceState(history.state, "", "/");
  window.scrollTo(0, 0);
  addEventListener("load", function () {
    window.scrollTo(0, 0);
    history.scrollRestoration = "auto";
  });
})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} ${italianno.variable} antialiased`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: restartAtHomeOnReload }} />
        <HomeIntro />
        <LenisProvider>
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          {children}
        </LenisProvider>
        <WhatsAppFloat />
        <WineFriendCursor />
      </body>
    </html>
  );
}
