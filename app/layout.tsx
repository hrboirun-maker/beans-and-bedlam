import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import StructuredData from "../components/StructuredData";
import {site} from "../lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: "Beans & Bedlam Pet Co. | Big Love. Little Paws. Occasional Chaos.",
  description: "Thoughtful finds for pets and the people who love them. Explore pet care printables, mugs, gifts, and apparel from Beans & Bedlam Pet Co.",
  verification: {
    other: {
      "p:domain_verify": "22cfc49bcf9223a2d6682f2525f79f91",
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <html lang="en"><body><a className="skip-link" href="#main">Skip to content</a><SiteHeader/><main id="main">{children}</main><SiteFooter/><StructuredData data={{"@context":"https://schema.org","@type":"Organization",name:site.name,url:site.url,logo:site.url+"/images/brand-logo-horizontal.png"}}/></body></html>;
}
