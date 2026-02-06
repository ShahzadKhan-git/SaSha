import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
});

export const metadata: Metadata = {
  title: "Sasha ❤️ | A Story of Us",
  description: "Some stories aren’t written… they are felt.",
  keywords: ["love", "story", "romantic", "proposal", "timeline"],
  authors: [{ name: "Your Name" }],
  openGraph: {
    title: "Sasha ❤️ | A Story of Us",
    description: "Some stories aren’t written… they are felt.",
    type: "website",
    locale: "en_US",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${poppins.variable} antialiased bg-sasha-black text-white`}
      >
        {children}
      </body>
    </html>
  );
}
