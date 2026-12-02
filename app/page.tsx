import Image from "next/image";
import Link from "next/link";
import { BookCover, BuyLink, ContactSection, Navigation, ShelfBook } from "./components";
import {
  bandBoosterPath, booksPath, brandLogo, email, facebookPage, offices, orderUrl, pageMetadata, phone, siteName, siteUrl,
} from "./site";

import { cambridgeCovers, studyBooks } from "./study-books";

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
      logo: new URL(brandLogo.src, siteUrl).href,
      sameAs: [facebookPage],
      telephone: phone.href.replace("tel:", ""),
      email,
      location: offices.map(({ name, streetAddress, addressLocality }) => ({
        "@type": "Place",
        name,
        address: { "@type": "PostalAddress", streetAddress, addressLocality, addressCountry: "BD" },
      })),
      areaServed: { "@type": "Country", name: "Bangladesh" },
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <div className="paper-header"><Navigation current="/" /></div>
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(shopSchema).replace(/</g, "\\u003c") }} />
        <section className="paper-hero" aria-labelledby="home-title">
          <div className="shell home-hero">
            <div className="hero-copy">
              <p className="eyebrow">An independent online bookshop</p>
              <h1 id="home-title">IELTS books for<br className="desktop-break" /> the work ahead.</h1>
              <p>Cambridge practice tests, writing guides, and speaking resources. From Boisob, with delivery across Bangladesh.</p>
              <div className="actions">
                <Link className="button" href={booksPath}>Explore IELTS books</Link>
                <Link className="button button--outline" href={bandBoosterPath}>IELTS Band Booster</Link>
              </div>
            </div>
            <Link className="featured" href={`${booksPath}#practice-tests`}>
              <div className="book-stack" aria-hidden="true">
                <BookCover className="stack-left" crop={cambridgeCovers[18]} alt="" />
                <BookCover className="stack-right" crop={cambridgeCovers[20]} alt="" />
                <BookCover className="stack-front" crop={cambridgeCovers[19]} alt="" preload />
              </div>
              <div className="featured-copy">
                <span className="eyebrow">Featured collection</span>
                <span className="featured-title">Cambridge IELTS Academic</span>
                <span className="edition">Volumes 11–20</span>
              </div>
            </Link>
          </div>
        </section>

        <section className="shell section-space" aria-labelledby="shelf-title">
          <div className="section-intro">
            <h2 id="shelf-title">On the IELTS shelf</h2>
            <p>Choose the books that fit what you’re working on.</p>
          </div>
          <div className="shelf">
            {studyBooks.map((book) => (
              <Link className="shelf-item" key={book.id} href={`${booksPath}#${book.id}`}>
                <ShelfBook book={book} />
              </Link>
            ))}
          </div>
        </section>

        <section className="order-section" aria-labelledby="order-title">
          <div className="shell section-space order-grid">
            <div>
              <h2 id="order-title">Order from Boisob</h2>
              <p>Order the IELTS Band Booster package online. For other books, message us on Facebook to confirm availability, pricing, and delivery.</p>
              <div className="actions">
                <Link className="button" href={bandBoosterPath}>See the Band Booster package</Link>
                <BuyLink className="button button--outline" label="Order on Facebook" />
              </div>
            </div>
            <a className="brand-banner" href={orderUrl} aria-label="Shop with Boisob on Facebook">
              <Image
                src="/images/boisob-banner.webp"
                alt="Boisob bookstore banner with the brand logo and shelves of books"
                width={2048}
                height={900}
              />
            </a>
          </div>
        </section>
        <ContactSection />
      </main>
    </>
  );
}
