import type { Metadata, Viewport } from "next";

import { PARENT_BRAND, PRODUCT_NAME, PRODUCT_URL } from "@/lib/brand";
import { productDescription, productTitle } from "@/lib/seo";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(PRODUCT_URL),
  applicationName: PRODUCT_NAME,
  title: {
    default: productTitle,
    template: `%s · ${PRODUCT_NAME}`,
  },
  description: productDescription,
  publisher: PARENT_BRAND,
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml", sizes: "any" }],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "180x180" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f8f1" },
    { media: "(prefers-color-scheme: dark)", color: "#101810" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
