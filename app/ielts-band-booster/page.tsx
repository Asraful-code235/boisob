import Image from "next/image";
import { Navigation } from "../components";
import { bandBoosterPath, collectionImage, collectionShareImage, pageMetadata, siteName, siteUrl } from "../site";
import { Countdown } from "./countdown";
import { advertisedRegularPrice, books, checkoutUrl, offerDeadline, price, taka } from "./offer";
import "@fontsource/noto-sans-bengali/bengali-400.css";
import "@fontsource/noto-sans-bengali/bengali-700.css";

const title = "IELTS Band Booster 7.5+ প্যাকেজ";
const description = "১৮টি IELTS বই, ২৬টি রেকর্ডেড ক্লাস ও সাপোর্টসহ Boisob-এর IELTS Band Booster প্যাকেজ। প্যাকেজের বিষয়বস্তু দেখুন এবং অনলাইনে অর্ডার করুন।";

export const metadata = pageMetadata({
  title, description, path: bandBoosterPath, image: collectionShareImage, locale: "bn_BD",
});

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
  ["ফর্ম পূরণ করুন", "চেকআউটে নাম, ফোন নম্বর এবং সম্পূর্ণ ডেলিভারি ঠিকানা দিন।"],
  ["ডেলিভারি নিন", "অর্ডার কনফার্ম হওয়ার পর প্রকাশিত ডেলিভারি সময় ৪৮–৭২ ঘণ্টা।"],
  ["পেমেন্ট করুন", "চেকআউটে পেমেন্টের নির্দেশনা দেখুন। বিকাশে পেমেন্টে ৳১০০ ক্যাশব্যাকের অফার দেওয়া আছে।"],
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
  name: title,
  description,
  image: new URL(collectionImage.src, siteUrl).href,
  brand: { "@type": "Brand", name: siteName },
  offers: {
    "@type": "Offer",
    price,
    priceCurrency: "BDT",
    priceValidUntil: offerDeadline.slice(0, 10),
    url: checkoutUrl,
  },
};

export default function BandBoosterPage() {
  return (
    <>
      <div className="paper-header"><Navigation current={bandBoosterPath} /></div>
      <main id="main" className="booster-page" lang="bn-BD">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(product).replace(/</g, "\\u003c") }} />
        <section className="paper-hero" aria-labelledby="offer-title">
          <div className="shell books-hero">
            <div className="hero-copy">
              <p className="eyebrow">লঞ্চ অফার · সীমিত সময়ের জন্য</p>
              <h1 id="offer-title"><span lang="en">IELTS Band<br /> Booster 7.5+</span> প্যাকেজ</h1>
              <p>১৮টি ট্রেইনার-রেকমেন্ডেড বই, ২৬টি রেকর্ডেড ক্লাস ও চার মডিউলের অনুশীলন। অফিসিয়াল IELTS রেজিস্ট্রেশনে থাকছে ৳১,৫০০ ক্যাশব্যাক।</p>
              <p className="offer-price"><strong>{taka(price)}</strong> <del>{taka(advertisedRegularPrice)}</del> <span>৮৮% ছাড়</span></p>
              <div className="actions">
                <a className="button" href="#order">এখনই অর্ডার করুন</a>
                <a className="button button--outline" href="#included">প্যাকেজে কী আছে</a>
              </div>
            </div>
            <Image {...collectionImage} className="offer-photo" alt="Boisob-এর Cambridge IELTS বই ও প্রস্তুতির গাইড" preload />
          </div>
        </section>
        <div className="offer-facts">
          <dl className="shell offer-grid">
            <div><dt>প্রস্তুতির বই</dt><dd>১৮টি</dd></div>
            <div><dt>রেকর্ডেড ক্লাস</dt><dd>২৬টি</dd></div>
            <div><dt>রেজিস্ট্রেশন ক্যাশব্যাক</dt><dd>৳১,৫০০</dd></div>
            <div><dt>কাউন্সেলিং</dt><dd>১-টু-১</dd></div>
          </dl>
        </div>
        <section className="shell section-space" aria-labelledby="audience-title">
          <h2 id="audience-title">কাদের জন্য এই প্যাকেজ</h2>
          <div className="offer-grid offer-cards">
            {audiences.map(([heading, copy]) => <div key={heading}><h3 lang="en">{heading}</h3><p>{copy}</p></div>)}
          </div>
        </section>
        <section className="order-section" aria-labelledby="benefits-title">
          <div className="shell section-space">
            <h2 id="benefits-title">কেন এই প্যাকেজ আলাদা</h2>
            <div className="offer-grid offer-benefits offer-cards">
              {benefits.map(([heading, copy]) => <div key={heading}><h3>{heading}</h3><p>{copy}</p></div>)}
            </div>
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
              <a className="button" href="#order">এখনই অর্ডার করুন</a>
            </div>
          </div>
        </section>
        <section className="order-section" aria-labelledby="steps-title">
          <div className="shell section-space">
            <h2 id="steps-title">কীভাবে অর্ডার করবেন</h2>
            <ol className="offer-grid offer-benefits offer-cards offer-steps">
              {steps.map(([heading, copy]) => <li key={heading}><h3>{heading}</h3><p>{copy}</p></li>)}
            </ol>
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
          <div className="shell section-space order-grid">
            <div>
              <h2 id="checkout-title">অর্ডার করুন</h2>
              <p>Boisob-এর চেকআউটে পরিমাণ বেছে নিন, কুপন থাকলে ব্যবহার করুন, তারপর নাম, ফোন ও ঠিকানা দিয়ে অর্ডার কনফার্ম করুন। চূড়ান্ত মোট ও পেমেন্টের নির্দেশনা সেখানেই দেখাবে।</p>
            </div>
            <div className="offer-checkout">
              <h3>IELTS Band Booster প্যাকেজ</h3>
              <dl className="contact-details">
                <div><dt>প্রতি প্যাকেজ</dt><dd>{taka(price)}</dd></div>
                <div><dt>ডেলিভারি</dt><dd>ফ্রি</dd></div>
              </dl>
              <a className="button" href={checkoutUrl}>চেকআউটে যান</a>
              <p className="checkout-domain"><span lang="en">boisob.com.bd</span>-এ অর্ডার সম্পন্ন হবে।</p>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
