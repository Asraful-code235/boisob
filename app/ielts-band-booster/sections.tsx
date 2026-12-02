import Image from "next/image";
import { BookCover } from "../components";
import { collectionImage, siteName, siteUrl } from "../site";
import { cambridgeCovers } from "../study-books";
import { Countdown } from "./countdown";
import { books, offerDeadline, price, taka } from "./offer";
import { OrderForm } from "./order-form";
import "@fontsource/noto-sans-bengali/bengali-400.css";
import "@fontsource/noto-sans-bengali/bengali-700.css";

export const offerTitle = "IELTS Band Booster 7.5+ প্যাকেজ";
export const offerDescription = "১৮টি IELTS বই, ২৬টি রেকর্ডেড ক্লাস ও সাপোর্টসহ Boisob-এর IELTS Band Booster প্যাকেজ। প্যাকেজের বিষয়বস্তু দেখুন এবং অনলাইনে অর্ডার করুন।";

const audiences = [
  ["IELTS Beginners", "এই বছর প্রথমবার IELTS দিতে চান।"],
  ["Band 6 → 7+", "বর্তমান স্কোর বাড়ানোর জন্য আরও অনুশীলন চান।"],
  ["Higher Study Aspirants", "বিদেশে উচ্চশিক্ষার প্রস্তুতি নিচ্ছেন।"],
  ["Second Timers", "দ্বিতীয়বার পরীক্ষা দেওয়ার আগে দুর্বল দিকগুলো নিয়ে কাজ করতে চান।"],
];

const benefits = [
  ["১৮টি ট্রেইনার-রেকমেন্ডেড বই", "Cambridge IELTS Academic 11–20 সহ বিষয়ভিত্তিক অনুশীলনের বই।"],
  ["২৬টি রেকর্ডেড ক্লাস", "Reading, Writing, Listening ও Speaking-এর ক্লাসে লাইফটাইম অ্যাক্সেস।"],
  ["১-টু-১ কাউন্সেলিং", "দেশ, বিশ্ববিদ্যালয় ও আবেদনের সময়সূচি নিয়ে ব্যক্তিগত গাইডলাইন।"],
  ["IELTS রেজিস্ট্রেশনে ৳১,৫০০ ক্যাশব্যাক", "অফিসিয়াল রেজিস্ট্রেশনের কনফার্মেশন শেয়ার করার পর প্রযোজ্য।"],
  ["প্রাইভেট সাপোর্ট গ্রুপ", "IELTS প্রস্তুতির প্রশ্ন নিয়ে মেন্টর ও অন্য শিক্ষার্থীদের সঙ্গে আলোচনা করুন।"],
  ["রাইটিং ও স্পিকিং ফিডব্যাক", "স্যাম্পল উত্তর ও টেমপ্লেট দিয়ে অনুশীলন করুন।"],
];

const steps = [
  ["ফর্ম পূরণ করুন", "এই পেজে নাম, ফোন নম্বর এবং সম্পূর্ণ ডেলিভারি ঠিকানা দিন।"],
  ["ফোনে নিশ্চিত করুন", "Boisob ফোন করে অর্ডার, ডেলিভারি ও পেমেন্টের তথ্য নিশ্চিত করবে।"],
  ["ডেলিভারি নিন", "অর্ডার নিশ্চিত হওয়ার পর প্রকাশিত ডেলিভারি সময় ৪৮–৭২ ঘণ্টা।"],
];

const questions = [
  ["ডেলিভারি কীভাবে পাব?", "অর্ডার কনফার্ম হওয়ার পর আপনার দেওয়া ঠিকানায় বই পৌঁছে যাবে। প্রকাশিত ডেলিভারি সময় ৪৮–৭২ ঘণ্টা।"],
  ["রেকর্ডেড ক্লাস কতদিন পাব?", "২৬টি রেকর্ডেড ক্লাসে লাইফটাইম অ্যাক্সেস দেওয়া হয়।"],
  ["৳১,৫০০ রেজিস্ট্রেশন ক্যাশব্যাক কীভাবে পাব?", "অফিসিয়াল IELTS রেজিস্ট্রেশন শেষ করে তার কনফার্মেশন Boisob-এর সঙ্গে শেয়ার করুন। ক্যাশব্যাকের শর্ত ও পদ্ধতি অর্ডারের সময় দেখে নিন।"],
  ["১-টু-১ কাউন্সেলিং কার জন্য?", "যারা বিদেশে উচ্চশিক্ষার পরিকল্পনা করছেন, তাদের দেশ, বিশ্ববিদ্যালয় ও আবেদনের সময়সূচি নিয়ে আলোচনা করার জন্য।"],
];

const product = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: offerTitle,
  description: offerDescription,
  image: new URL(collectionImage.src, siteUrl).href,
  brand: { "@type": "Brand", name: siteName },
  offers: {
    "@type": "Offer",
    price,
    priceCurrency: "BDT",
    priceValidUntil: offerDeadline.slice(0, 10),
    url: new URL("/#order", siteUrl).href,
  },
};

export function BandBoosterSections() {
  return (
    <div className="booster-page" lang="bn-BD">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, "\\u003c") }} />
      <section className="paper-hero" aria-labelledby="offer-title">
        <div className="shell home-hero">
          <div className="hero-copy">
            <p className="eyebrow">লঞ্চ অফার · সীমিত সময়ের জন্য</p>
            <h1 id="offer-title"><span lang="en">IELTS Band<br className="desktop-break" /> Booster 7.5+</span> <span className="offer-title-bengali">প্যাকেজ</span></h1>
            <p>১৮টি ট্রেইনার-রেকমেন্ডেড বই, ২৬টি রেকর্ডেড ক্লাস ও চার মডিউলের অনুশীলন। অফিসিয়াল IELTS রেজিস্ট্রেশনে থাকছে ৳১,৫০০ ক্যাশব্যাক।</p>
            <div className="actions offer-actions">
              <strong className="offer-price">{taka(price)}</strong>
              <a className="button" href="#order">এখনই অর্ডার করুন</a>
              <a className="button button--outline" href="#included">প্যাকেজে কী আছে</a>
            </div>
          </div>
          <a className="featured" href="#included">
            <div className="book-stack" aria-hidden="true">
              <BookCover className="stack-left" crop={cambridgeCovers[18]} alt="" />
              <BookCover className="stack-right" crop={cambridgeCovers[20]} alt="" />
              <BookCover className="stack-front" crop={cambridgeCovers[19]} alt="" preload />
            </div>
            <div className="featured-copy">
              <span className="eyebrow">প্যাকেজের বই</span>
              <span className="featured-title" lang="en">Cambridge IELTS Academic</span>
              <span className="edition" lang="en">Volumes 11–20</span>
            </div>
          </a>
        </div>
      </section>
      <section id="included" className="shell section-space" aria-labelledby="included-title">
        <h2 id="included-title">প্যাকেজে কী কী থাকছে</h2>
        <div className="offer-split">
          <div>
            <h3>১৮টি বই</h3>
            <ul className="offer-list" lang="en">{books.map((book) => <li key={book}>{book}</li>)}</ul>
          </div>
          <div>
            <h3>বইয়ের সঙ্গে</h3>
            <ul className="offer-list">
              <li>২৬টি মাস্টারক্লাসে লাইফটাইম অ্যাক্সেস</li>
              <li>অফিসিয়াল IELTS রেজিস্ট্রেশনে ৳১,৫০০ ক্যাশব্যাক</li>
              <li>প্রাইভেট সাপোর্ট গ্রুপে অ্যাক্সেস</li>
              <li>বিদেশে পড়াশোনার জন্য বিনামূল্যে গাইডলাইন</li>
            </ul>
            <figure className="offer-figure">
              <Image {...collectionImage} className="offer-photo" alt="Boisob-এর Cambridge IELTS বই ও প্রস্তুতির গাইড" />
              <figcaption>Boisob-এর Cambridge IELTS বই ও প্রস্তুতির গাইড</figcaption>
            </figure>
            <div className="actions"><a className="button" href="#order">এখনই অর্ডার করুন</a></div>
          </div>
        </div>
      </section>
      <section className="order-section" aria-labelledby="benefits-title">
        <div className="shell section-space offer-split">
          <div>
            <h2 id="benefits-title">কেন এই প্যাকেজ আলাদা</h2>
            <dl className="offer-notes">
              {benefits.map(([heading, copy]) => <div key={heading}><dt>{heading}</dt><dd>{copy}</dd></div>)}
            </dl>
          </div>
          <div>
            <h2>কাদের জন্য এই প্যাকেজ</h2>
            <dl className="offer-notes">
              {audiences.map(([heading, copy]) => <div key={heading}><dt lang="en">{heading}</dt><dd>{copy}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>
      <section className="shell section-space offer-split" aria-labelledby="offer-window-title">
        <div>
          <h2 id="offer-window-title">সীমিত সময়ের অফার</h2>
          <Countdown />
        </div>
        <div className="faq-list">
          <h2>সাধারণ প্রশ্ন</h2>
          {questions.map(([question, answer]) => (
            <details key={question}><summary>{question}</summary><p>{answer}</p></details>
          ))}
        </div>
      </section>
      <section id="order" className="order-section" aria-labelledby="checkout-title">
        <div className="shell section-space">
          <h2 id="checkout-title">অর্ডার করুন</h2>
          <ol className="offer-steps">
            {steps.map(([heading, copy]) => <li key={heading}><strong>{heading}</strong> {copy}</li>)}
          </ol>
          <OrderForm />
        </div>
      </section>
    </div>
  );
}
