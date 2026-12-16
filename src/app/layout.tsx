import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dospuntostres.vercel.app/"),
  title: "Min Liten Maur",
  description: "Una mirada a mi mente",
  openGraph: {
    title: "Min Liten Maur",
    description: "Una mirada a mi mente",
    type: "website",
    images: [
      {
        url: "/wir.jpg",
        width: 1200,
        height: 630,
        alt: "Min Liten Maur",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Min Liten Maur",
    description: "Una mirada a mi mente",
    images: ["/wir.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable}  h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
