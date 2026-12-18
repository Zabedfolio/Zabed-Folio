import { GeistMono, GeistSans } from "geist/font";
import { Bricolage_Grotesque, Pacifico } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import "./globals.css";

const pacifico = Pacifico({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-pacifico"
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://zabedmahmud.com"),
  title: "Zabed Mahmud — Build, Fix & Scale Websites and Web Apps",
  description:
    "AI can build your website. But who makes sure it actually works? I build, fix and scale websites and web apps for founders and businesses.",
  keywords: [
    "full stack developer",
    "nextjs",
    "react",
    "postgresql",
    "mongodb",
    "saas",
    "ecommerce",
    "website health check",
    "web developer",
    "zabed mahmud"
  ],
  openGraph: {
    title: "Zabed Mahmud — Build, Fix & Scale Websites and Web Apps",
    description:
      "AI can build your website. But who makes sure it actually works? I build, fix and scale websites and web apps for founders and businesses.",
    images: [
      {
        url: "/main-pic.jpg",
        width: 1200,
        height: 630
      }
    ],
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Zabed Mahmud — Build, Fix & Scale Websites and Web Apps",
    description:
      "AI can build your website. But who makes sure it actually works? I build, fix and scale websites and web apps for founders and businesses."
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/logo.png",
  },
  robots: "index, follow"
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable} ${pacifico.variable} ${bricolage.variable}`}
    >
      <body>
        <AnalyticsTracker />
        {children}
        <Analytics />
      </body>
    </html>
  );
}