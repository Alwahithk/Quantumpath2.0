import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { site } from "@/lib/site";
import { JsonLd } from "@/components/json-ld";
import { Analytics } from "@/components/analytics";

const homeTitle = `${site.name} | ${site.category}`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: homeTitle,
    template: `%s | ${site.shortName}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "custom web applications",
    "mobile application development",
    "Generative AI software",
    "IT services",
    "managed IT support",
    "website development",
    "cloud infrastructure management",
    "AWS management",
    "Google Cloud management",
    "Microsoft Azure management",
    "cybersecurity",
    "business automation",
    "Google Workspace",
    "Microsoft 365",
  ],
  openGraph: {
    type: "website",
    siteName: site.name,
    locale: "en_US",
    url: "/",
    title: homeTitle,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: homeTitle, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  category: "technology",
  // Search Console / Bing Webmaster ownership tags. Set the codes in your host's environment settings.
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
      ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION }
      : undefined,
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: "#001A3D",
  width: "device-width",
  initialScale: 1,
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  slogan: site.tagline,
  logo: `${site.url}${site.logo.src}`,
  description: site.description,
  email: site.contact.email,
  telephone: site.contact.phone,
  sameAs: site.social.linkedin ? [site.social.linkedin] : [],
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    email: site.contact.email,
    telephone: site.contact.phone,
    areaServed: "US",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  alternateName: site.shortName,
  url: site.url,
  description: site.description,
  inLanguage: "en-US",
  publisher: { "@type": "Organization", name: site.name, url: site.url },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <JsonLd data={orgJsonLd} />
        <JsonLd data={websiteJsonLd} />
      </head>
      <body>
        <div aria-hidden className="scroll-progress" />
        <Header />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
