import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "./redux/StoreProvider";
import CartDrawer from "./components/cart/CartDrawer";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Terra Harvest — Premium Dehydrated Fruits",
  description:
    "Naturally preserved, purely delicious. Discover our handcrafted collection of premium dehydrated fruits, sourced from organic farms and prepared with artisanal care.",
  keywords: [
    "dehydrated fruits",
    "dried fruits",
    "organic snacks",
    "natural fruits",
    "premium dried fruits",
    "healthy snacks",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${inter.variable} antialiased`}
    >
      <body className="min-h-screen flex flex-col">
        <StoreProvider>
          {children}
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
