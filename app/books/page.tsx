import Image from "next/image";
import Link from "next/link";
import { BuyLink, Navigation } from "../components";
import { booksPath, collectionImage, pageMetadata, siteName, siteUrl } from "../site";

const title = "Cambridge IELTS Academic Books & Study Guides";
const description = "Explore Boisob’s IELTS Academic collection in Bangladesh, including Cambridge IELTS 11–20, Writing Task 1 and 2 guides, and speaking practice books. Order on Facebook.";

export const metadata = pageMetadata({ title, description, path: booksPath, image: collectionImage });

const breadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: siteName, item: siteUrl.href },
    { "@type": "ListItem", position: 2, name: "IELTS Books", item: new URL(booksPath, siteUrl).href },
  ],
};

const resources = [
  {
    title: "Cambridge IELTS Academic",
    detail: "Use volumes 11–20 for test-format practice across Listening, Reading, Writing, and Speaking.",
  },
  {
    title: "Writing Task 1 & 2",
    detail: "Learn to describe line graphs, bar charts, pie charts, and tables for Task 1, then work on essay structure for Task 2.",
  },
  {
    title: "Speaking practice",
    detail: "Use cue cards to plan and practise Part 2 responses, then record yourself to review fluency and vocabulary.",
  },
];

const questions = [
  {
    question: "How much is the IELTS book bundle?",
    answer: "Boisob’s August Facebook post advertised a 17-book bundle for ৳1,200 with a recorded IELTS course. Message us on Facebook for the current price and what’s included.",
  },
  {
    question: "Can I order from outside Dhaka?",
    answer: "Boisob offers delivery across Bangladesh. Send us your area on Facebook so we can confirm the delivery cost and timing.",
  },
];

export default function BooksPage() {
  return (
    <>
      <Navigation current="books" />
      <main id="main">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c") }} />
        <section className="shell hero books-hero" aria-labelledby="books-title">
          <div className="hero-copy">
            <nav className="breadcrumb" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span aria-current="page">IELTS Books</span>
            </nav>
            <h1 id="books-title">IELTS books for <em>focused practice.</em></h1>
            <p>Explore Cambridge IELTS Academic practice tests and guides for the sections you want to improve.</p>
            <div className="actions">
              <BuyLink />
              <a className="text-link" href="#study-materials">See study materials</a>
            </div>
            <p className="order-note">Buy now takes you to the Boisob Facebook page.</p>
          </div>
          <figure className="hero-photo">
            <div className="photo-frame">
              <Image {...collectionImage} sizes="(max-width: 760px) 100vw, 620px" preload />
            </div>
            <figcaption><span>Cambridge IELTS 11–20</span><span>Academic practice</span></figcaption>
          </figure>
        </section>

        <section id="study-materials" className="collection-band" aria-labelledby="materials-title">
          <div className="shell band-grid">
            <div>
              <p className="eyebrow">Study materials</p>
              <h2 id="materials-title">What’s on<br /> <em>the shelf?</em></h2>
            </div>
            <dl className="band-topics">
              {resources.map(({ title, detail }) => (
                <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="shell faq-section" aria-labelledby="faq-title">
          <div>
            <h2 id="faq-title">Ordering <em>questions</em></h2>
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
        </section>
      </main>
    </>
  );
}
