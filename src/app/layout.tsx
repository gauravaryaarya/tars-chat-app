import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
// Ye line hamare banaye hue bridge ko import kar rahi hai
import ConvexClientProvider from "./providers/ConvexClientProvider"; 

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tars Chat App",
  description: "Built for Tars challenge",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {/* Yahan humne poore app (children) ko Provider ke andar daal diya */}
        <ConvexClientProvider>
          {children}
        </ConvexClientProvider>
      </body>
    </html>
  );
}