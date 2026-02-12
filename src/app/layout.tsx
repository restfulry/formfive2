import type { Metadata } from "next";
import { Bebas_Neue, Epilogue } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const display = Bebas_Neue({
  weight: ["400"],
  subsets: ["latin"],
  variable: "--font-display",
});

const body = Epilogue({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Form Five | Video Production Company",
  description:
    "A creative video production company that connects brands to people through emotion-focused storytelling.",
  openGraph: {
    title: "Form Five | Video Production Company",
    description:
      "A creative video production company that connects brands to people through emotion-focused storytelling.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${body.variable} ${display.variable}`}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
