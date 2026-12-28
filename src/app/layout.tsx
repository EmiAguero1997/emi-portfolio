import type { Metadata, Viewport } from "next";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import AppNavbar from "./components/navbar";
import Footer from "./components/footer";
import { modeScript } from "./components/mode";
import { profile, siteUrl } from "@/data/profile";

const title = `${profile.name} | ${profile.headline}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: profile.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    title,
    description: profile.description,
    url: "/",
    siteName: profile.name,
    locale: "en_US",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: title }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#E6EEF8" },
    { media: "(prefers-color-scheme: dark)", color: "#0A1628" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // modeScript sets data-mode before hydration.
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
      </head>
      <body id="top">
        <div className="glow" aria-hidden="true">
          {[1, 2, 3, 4].map((n) => <span key={n} className={`glow__blob glow__blob--${n}`} />)}
        </div>
        <a className="skip-link" href="#main">Skip to content</a>
        <AppNavbar />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
