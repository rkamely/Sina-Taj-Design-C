import type { Metadata } from "next";
import { site } from "../config";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sina Tajbakhsh | Real Estate",
  description: site.description,
  openGraph: { title: "Sina Tajbakhsh | Real Estate", description: site.description, type: "website" },
  icons: { icon: "/mark.svg" },
};

export default function Layout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
