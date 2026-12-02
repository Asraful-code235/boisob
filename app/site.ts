import type { Metadata } from "next";

export const siteName = "Boisob";
const netlifySiteUrl = process.env.NETLIFY === "true" ? process.env.URL : undefined;
export const siteUrl = new URL(
  new URL(process.env.SITE_URL ?? netlifySiteUrl ?? "https://boisob.com").origin,
);
export const booksPath = "/books/";
export const orderUrl = "https://www.facebook.com/share/1GPDcS3okq/?mibextid=wwXIfr";
export const facebookPage = "https://www.facebook.com/profile.php?id=61579898926181";
export const phone = { label: "+880 1713 260216", href: "tel:+8801713260216" };

export const collectionImage = {
  src: "/images/boisob-ielts-collection.jpg",
  width: 1535,
  height: 1024,
  alt: "Cambridge IELTS Academic books and IELTS study guides displayed in three rows",
};

export const collectionShareImage = {
  src: "/images/ielts-social.jpg",
  width: 1200,
  height: 630,
  alt: collectionImage.alt,
};

type PageDetails = {
  title: string;
  description: string;
  path: string;
  image?: typeof collectionImage;
};

const bannerShareImage = {
  src: "/images/boisob-social.jpg",
  width: 1200,
  height: 630,
  alt: "Boisob online bookstore banner with its logo and shelves of books",
};

export function pageMetadata({
  title,
  description,
  path,
  image = bannerShareImage,
}: PageDetails): Metadata {
  const pageTitle = `${title} | ${siteName}`;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName,
      title: pageTitle,
      description,
      url: path,
      locale: "en_BD",
      images: [{ url: image.src, width: image.width, height: image.height, type: "image/jpeg", alt: image.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      images: [{ url: image.src, alt: image.alt }],
    },
  };
}
