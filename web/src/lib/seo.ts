import type { Metadata } from "next";

import { PARENT_BRAND, PRODUCT_NAME, PRODUCT_URL } from "./brand";

export const productTitle = `${PRODUCT_NAME} by ${PARENT_BRAND} | Agricultural Carbon Credits & Digital MRV`;
export const productDescription =
  "Manage agricultural carbon projects with Madhuvan by Sensegrass. Enrol farms, monitor practices, estimate carbon credits, and trace farmer payouts.";

const socialImage = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "Madhuvan by Sensegrass, agricultural carbon credits and digital MRV, over an aerial view of farmland",
};

export function publicMetadata(
  path: "/" | "/verify",
  title: string,
  description: string,
): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: `${PRODUCT_NAME} by ${PARENT_BRAND}`,
      url: new URL(path, PRODUCT_URL),
      title,
      description,
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [socialImage],
    },
  };
}

export const noIndex: Metadata["robots"] = { index: false, follow: false };
