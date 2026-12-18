import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display, Caveat } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ["italic", "normal"],
  variable: "--font-playfair",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LAXMI | Graphic Designer & Full-Stack Developer",
    template: "%s | LAXMI",
  },
  description:
    "Portfolio of LAXMI — professional graphic designer, UI/UX designer and full-stack developer from Imadol, Lalitpur, Nepal. Designing brands and building digital experiences.",
  keywords: [
    "LAXMI",
    "Laxmi Chaudhary",
    "graphic designer",
    "UI/UX designer",
    "full-stack developer",
    "portfolio",
    "Lalitpur",
    "Nepal",
    "branding",
    "web design",
    "web development",
    "React",
    "Next.js",
  ],
  authors: [{ name: "LAXMI" }],
  creator: "LAXMI",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${siteUrl}/`,
    siteName: "LAXMI — Designer & Developer",
    title: "LAXMI | Graphic Designer & Full-Stack Developer",
    description:
      "Designing brands. Building digital experiences. Professional graphic design, UI/UX design and full-stack development.",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "LAXMI — Designer & Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "LAXMI | Graphic Designer & Full-Stack Developer",
    description: "Designing brands. Building digital experiences.",
    images: ["/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg" }, { url: "/logo.png" }],
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#070b1e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} ${caveat.variable}`}>
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Navbar />
        <main id="main-content" className="relative z-10">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
