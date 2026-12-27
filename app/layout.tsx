import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pati Dostu Veteriner | Mahallenizin veterineri",
  description:
    "On yıldır kedi, köpek ve kuş dostlarımızın yanındayız. Randevu isteği ve 7/24 nöbetçi hekim telefonu: 0224 000 00 00.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
