import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL("https://carolstreamsumppump.com"),
  title: { default: "Sump Pump Services in Carol Stream, IL | Carol Stream Sump Pump", template: "%s | Carol Stream Sump Pump" },
  description: "Explore sump pump and basement plumbing services in Carol Stream, Illinois. Request information about pump repair, replacement, installation and basement plumbing.",
  alternates: { canonical: "/" },
  openGraph: { type: "website", locale: "en_US", siteName: "Carol Stream Sump Pump", url: "https://carolstreamsumppump.com" }
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
 return <html lang="en-US"><body>{children}</body></html>;
}