import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  weight: ['400', '500', '600', '700', '800'],
  subsets: ["latin"],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Project Wheat and Rice - Fighting Global Hunger",
  description: "Join us in our mission to combat global hunger and malnutrition through sustainable agriculture and food security programs.",
  keywords: "NGO, hunger relief, food security, sustainable agriculture, wheat, rice, global development",
  authors: [{ name: "Project Wheat and Rice Foundation" }],
  openGraph: {
    title: "Project Wheat and Rice - Fighting Global Hunger",
    description: "Join us in our mission to combat global hunger and malnutrition through sustainable agriculture and food security programs.",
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
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
