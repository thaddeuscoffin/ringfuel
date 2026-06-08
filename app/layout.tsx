import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RingFuel | Voice Infrastructure and Lead-to-Call Automation",
  description:
    "RingFuel is an AI-driven voice infrastructure platform for performance agencies, brands, and networks. Route calls, automate lead follow-up, enrich consumer data, and optimize ROI.",
  metadataBase: new URL("https://ringfuel.io"),
  openGraph: {
    title: "RingFuel | Voice Infrastructure and Lead-to-Call Automation",
    description:
      "AI-powered voice infrastructure built to turn every lead into the highest-value conversation.",
    url: "https://ringfuel.io",
    siteName: "RingFuel",
    images: [
      {
        url: "/images/rf5.png",
        width: 1536,
        height: 1024,
        alt: "RingFuel brand icon"
      }
    ],
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
