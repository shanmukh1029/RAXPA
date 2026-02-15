import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import CartDrawer from "@/components/CartDrawer";
import SmoothScroll from "@/components/SmoothScroll";


const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modern Plant Nursery - Editorial with Motion",
  description: "Cultivate your sanctuary with our curated collection of rare and premium botanical specimens.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=btn" />
      </head>
      <body
        className={`${cormorantGaramond.variable} ${montserrat.variable} antialiased font-sans bg-petal-white dark:bg-background-dark text-jet-black dark:text-white`}
      >
        <SmoothScroll>
          <CartProvider>

            <Header />
            <CartDrawer />
            {children}
          </CartProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
