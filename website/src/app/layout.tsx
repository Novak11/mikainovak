import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VisualStudio | Professional Photography & Video Production Belgrade",
  description: "Professional photography and video production services in Belgrade. Wedding photography, events, portraits, commercial videos, music videos, documentaries. Award-winning team. From 80EUR.",
  keywords: "photography Belgrade, video production Belgrade, wedding photography, commercial video, music video, documentary, portrait photography",
  openGraph: {
    title: "VisualStudio | Professional Photography & Video Production",
    description: "Complete visual storytelling solutions - from capturing your moment to producing your message.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
