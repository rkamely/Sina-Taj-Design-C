import type { Metadata } from "next";
import { site } from "../config";
import { BrandIntro } from "../components/brand-intro";
import "./globals.css";

export const metadata: Metadata = {
  title: site.name + " | Real Estate",
  description: site.description,
  openGraph: { title: site.name + " | Real Estate", description: site.description, type: "website" },
  icons: { icon: "/mark.svg" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><BrandIntro />{children}</body></html>;
}
