import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Hall of Project",
    default: "Hall of Project — Engineering, Preserved as Art",
  },
  description:
    "An immersive 3D European classical museum showcasing software engineering projects. Walk through the gallery, inspect exhibits, and discover the craft behind each work.",
  keywords: [
    "portfolio",
    "3D museum",
    "software engineering",
    "interactive",
    "React Three Fiber",
    "Hall of Project",
  ],
  openGraph: {
    type: "website",
    title: "Hall of Project",
    description: "Engineering, Preserved as Art. An immersive 3D museum portfolio.",
    siteName: "Hall of Project",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hall of Project",
    description: "Engineering, Preserved as Art. An immersive 3D museum portfolio.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#4A3024",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
