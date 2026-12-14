import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "@fontsource-variable/newsreader/opsz.css";
import "@fontsource-variable/newsreader/opsz-italic.css";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SITE } from "@/content/site";

export const metadata: Metadata = {
  title: {
    default: `${SITE.name} — Motion Designer & Design Engineer`,
    template: `%s — ${SITE.name}`,
  },
  description: SITE.metaDescription,
  metadataBase: new URL(SITE.url),
  openGraph: {
    title: `${SITE.name} — Motion Designer & Design Engineer`,
    description: SITE.metaDescription,
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_AU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Motion Designer & Design Engineer`,
    description: SITE.metaDescription,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f4f3f2",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body>
        <Providers>
          <Header />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
