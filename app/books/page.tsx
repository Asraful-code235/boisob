import Image from "next/image";
import Link from "next/link";
import { BuyLink, ContactSection, Navigation, ShelfBook } from "../components";
import { bandBoosterPath, booksPath, collectionImage, collectionShareImage, pageMetadata, siteName, siteUrl } from "../site";

import { studyBooks } from "../study-books";

const title = "Cambridge IELTS Academic Books & Study Guides";
const description = "Explore Boisob’s IELTS Academic collection in Bangladesh, including Cambridge IELTS 11–20, Writing Task 1 and 2 guides, and speaking practice books. Order on Facebook.";

export const metadata = pageMetadata({ title, description, path: booksPath, image: collectionShareImage });

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: siteName, item: siteUrl.href },
    { "@type": "ListItem", position: 2, name: "IELTS Books", item: new URL(booksPath, siteUrl).href },
  ],
};

const questions = [
  {
    question: "How much is the IELTS book bundle?",
    answer: "The IELTS Band Booster offer lists 18 books and 26 recorded classes for ৳1,199. Check the package page for details and confirm the current price at checkout.",
  },
  {
    question: "Can I order from outside Dhaka?",
    answer: "Boisob offers delivery across Bangladesh. Send us your area on Facebook so we can confirm the delivery cost and timing.",
  },
];

export default function BooksPage() {
  return (
    <>
      <div className="paper-header"><Navigation current={booksPath} /></div>
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
        <section className="paper-hero" aria-labelledby="books-title">
          <div className="shell books-hero">
            <div className="hero-copy">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">IELTS Books</span>
              </nav>
              <h1 id="books-title">The IELTS<br className="desktop-break" /> collection</h1>
              <p>Find Cambridge IELTS Academic practice tests and guides for the skills you want to improve.</p>
              <div className="actions">
                <Link className="button" href={bandBoosterPath}>Shop IELTS Band Booster</Link>
                <a className="button button--outline" href="#study-materials">Browse the shelf</a>
              </div>
            </div>
            <figure className="collection-photo">
              <Image {...collectionImage} preload />
              <figcaption>Cambridge IELTS Academic books and study guides from Boisob.</figcaption>
            </figure>
          </div>
        </section>

        <section id="study-materials" className="shell section-space" aria-labelledby="materials-title">
          <div className="section-intro">
            <h2 id="materials-title">Study materials</h2>
          </div>
          <div className="shelf">
            {studyBooks.map((book) => (
              <article className="shelf-item" key={book.id} id={book.id}>
                <ShelfBook book={book} />
              </article>
            ))}
          </div>
        </section>

        <section className="order-section" aria-labelledby="faq-title">
          <div className="shell section-space order-grid">
            <div>
              <h2 id="faq-title">Ordering questions</h2>
              <BuyLink label="Order on Facebook" />
            </div>
            <div className="faq-list">
              {questions.map(({ question, answer }) => (
                <details key={question}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
        <ContactSection />
      </main>
    </>
  );
}
