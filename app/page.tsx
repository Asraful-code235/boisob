import Image from "next/image";
import Link from "next/link";
import { BuyLink, Navigation } from "./components";
import {
  booksPath, collectionImage, facebookPage, orderUrl, pageMetadata, phone, siteName, siteUrl,
} from "./site";

const description = "Boisob is an online bookshop in Bangladesh. Explore Cambridge IELTS Academic practice books and study guides, and order through Facebook.";

export const metadata = pageMetadata({
  title: "IELTS Books & Online Bookshop in Bangladesh",
  description,
  path: "/",
});

const shopSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": new URL("/#website", siteUrl).href,
      name: siteName,
      url: siteUrl.href,
      inLanguage: "en-BD",
      publisher: { "@id": new URL("/#shop", siteUrl).href },
    },
    {
      "@type": "OnlineStore",
      "@id": new URL("/#shop", siteUrl).href,
      name: siteName,
      alternateName: "Boisob.com",
      url: siteUrl.href,
      description,
      sameAs: [facebookPage],
      telephone: phone.label,
      areaServed: { "@type": "Country", name: "Bangladesh" },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <Navigation current="home" />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(shopSchema).replace(/</g, "\\u003c") }} />
        <section className="shell hero" aria-labelledby="home-title">
          <div className="hero-copy">
            <p className="eyebrow">An online bookshop in Bangladesh</p>
            <h1 id="home-title">The right books for your <em>next chapter.</em></h1>
            <p>From Cambridge IELTS practice tests to guides for writing and speaking, find books that help you make a study plan and stick to it.</p>
            <div className="actions">
              <Link className="button" href={booksPath}>Explore IELTS books</Link>
              <BuyLink className="text-link" />
            </div>
          </div>
          <figure className="hero-photo">
            <div className="photo-frame">
              <Image {...collectionImage} sizes="(max-width: 760px) 100vw, 620px" preload />
            </div>
            <figcaption><span>From the Boisob bookshop</span><span>IELTS Academic</span></figcaption>
          </figure>
        </section>

        <section className="collection-band" aria-labelledby="collection-title">
          <div className="shell band-grid">
            <div>
              <p className="eyebrow">The IELTS collection</p>
              <h2 id="collection-title">Build a better<br /> <em>study routine.</em></h2>
            </div>
            <div className="band-topics">
              <div><span>Practice tests</span><p>Cambridge IELTS Academic books 11–20.</p></div>
              <div><span>Writing guides</span><p>Work on Task 1 charts and Task 2 essays.</p></div>
              <div><span>Speaking resources</span><p>Use cue cards and guides to practise answering aloud.</p></div>
              <Link className="text-link" href={booksPath}>See the collection</Link>
            </div>
          </div>
        </section>

        <section className="shell banner-section" aria-labelledby="order-title">
          <div className="banner-intro">
            <h2 id="order-title">Order from <em>Boisob.</em></h2>
            <p>Message us on Facebook to confirm availability, price, and delivery anywhere in Bangladesh.</p>
          </div>
          <a className="brand-banner" href={orderUrl} aria-label="Shop with Boisob on Facebook">
            <Image
              src="/images/boisob-banner.webp"
              alt="Boisob bookshop banner showing the brand logo, bookshelves, and home delivery information"
              width={2048}
              height={900}
              sizes="(max-width: 760px) 100vw, 1216px"
            />
          </a>
        </section>
      </main>
    </>
  );
}
