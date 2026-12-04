import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Fog",
  description: "Specialty coffee, brewed slow.",
  openGraph: {
    title: "Fog — Specialty Coffee",
    description: "Pulled fresh. Just made. Order ahead.",
    type: "website",
    images: [{ url: "https://fog.cafe/og-image.png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased text-white`}>
        <body className={`${inter.className} antialiased text-white`}>
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{
      __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Fog",
        "url": "https://fog.cafe",
        "description": "Speciality coffee, pulled fresh.",
      }),
    }}
  />
  <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50"></header>
        <header className="fixed top-0 left-0 right-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800/50">
          <div className="max-w-4xl mx-auto flex justify-between items-center px-6 py-4">
            <Link href="/" className="text-lg font-bold tracking-tighter text-white">Fog</Link>
            <nav className="flex gap-6 text-sm text-slate-400">
              <Link href="/menu" className="hover:text-white transition">Menu</Link>
              <Link href="/order" className="hover:text-white transition">Order</Link>
            </nav>
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}   