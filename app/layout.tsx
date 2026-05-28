import type { Metadata } from "next";
import "./globals.css";

import localFont from "next/font/local";

const polySans = localFont({
  src: "../public/fonts/polysanstrial-neutral.otf",
});

export const metadata: Metadata = {
  title: "Patient Table",
  description: "Displays various claims data for a patient",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${polySans.className} antialiased`}>{children}</body>
    </html>
  );
}
