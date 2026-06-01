import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Demo Education Service",
  description: "Demo website layanan edukasi by mowen.solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
