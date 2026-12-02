import type { Metadata } from "next";

export const siteName = "Boisob";
export const hostedCheckoutOrigin = "https://boisob.com.bd";
const netlifyPrimaryUrl = process.env.NETLIFY === "true" ? process.env.URL : undefined;
const netlifySiteUrl = netlifyPrimaryUrl && new URL(netlifyPrimaryUrl).origin === hostedCheckoutOrigin
  ? `https://${process.env.SITE_NAME ?? "boisob"}.netlify.app`
  : netlifyPrimaryUrl;
export const siteUrl = new URL(
  new URL(process.env.SITE_URL ?? netlifySiteUrl ?? "https://boisob.com").origin,
);
export const booksPath = "/books/";
export const bandBoosterPath = "/ielts-band-booster/";
export const contactPath = "/contact/";
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Employee", href: "/employee/" },
  { label: "Contact", href: contactPath },
] as const;
export const brandLogo = { src: "/images/boisob-logo.png", width: 778, height: 336 };
export const email = "boishob.bd@gmail.com";
export const offices = [
  {
    name: "Cumilla Head Office",
    streetAddress: "Muradnagar, Ward No. 01, Muradnagar Post Office, Muradnagar Upazila",
    addressLocality: "Cumilla",
  },
  {
    name: "Dhaka Sub-Branch",
    streetAddress: "Navana Cordelia, House 61, Road 17, Block C, Banani",
    addressLocality: "Dhaka",
  },
];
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
  alt: "Boisob logo beside the Cambridge IELTS Academic collection",
};

type PageDetails = {
  title: string;
  description: string;
  path: string;
  image?: typeof collectionImage;
  locale?: string;
};

const brandShareImage = {
  src: "/images/boisob-social.jpg",
  width: 1200,
  height: 630,
  alt: "Boisob logo with an open book and Bengali lettering",
};

export function pageMetadata({
  title,
  description,
  path,
  image = brandShareImage,
  locale = "en_BD",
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
      locale,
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
