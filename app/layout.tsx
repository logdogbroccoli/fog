export const metadata: Metadata = {
  title: "Fog",
  description: "Specialty coffee, brewed slow.",
  openGraph: {
    title: "Fog — Specialty Coffee",
    description: "Brewed slow. Served warm. Order ahead.",
    type: "website",
    images: [{ url: "/og-image.png" }],
  },
};   

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}   