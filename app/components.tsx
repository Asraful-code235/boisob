import Image from "next/image";
import Link from "next/link";
import { bandBoosterPath, booksPath, brandLogo, collectionImage, email, facebookPage, navigation, orderUrl, phone } from "./site";
import type { BookCrop, studyBooks } from "./study-books";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Boisob home">
      <Image {...brandLogo} alt="" />
    </Link>
  );
}

export function Navigation({ current }: { current: (typeof navigation)[number]["href"] | typeof booksPath | typeof bandBoosterPath }) {
  return (
    <header className="site-header shell">
      <Wordmark />
      <nav aria-label="Main navigation">
        {navigation.map(({ label, href }) => (
          <Link href={href} key={href} aria-current={current === href ? "page" : undefined}>{label}</Link>
        ))}
      </nav>
      <Link className="button button--header" href={current === bandBoosterPath ? `${bandBoosterPath}#order` : bandBoosterPath}>Buy now</Link>
    </header>
  );
}

export function BuyLink({ className = "button", label = "Buy now" }: { className?: string; label?: string }) {
  return <a className={className} href={orderUrl}>{label}</a>;
}

export function ShelfBook({ book }: { book: (typeof studyBooks)[number] }) {
  return (
    <>
      <div className="shelf-art">
        <BookCover crop={book.cover} alt={book.coverAlt} />
      </div>
      <div className="shelf-copy">
        <p className="category">{book.category}</p>
        <h3>{book.title}</h3>
        <p>{book.description}</p>
      </div>
    </>
  );
}

export function BookCover({
  crop,
  alt,
  className,
  preload,
}: {
  crop: BookCrop;
  alt: string;
  className?: string;
  preload?: boolean;
}) {
  const { width, height } = crop;

  return (
    <span className={className ? `book-cover ${className}` : "book-cover"}>
      <span className="book-cover-crop" style={{ aspectRatio: `${width} / ${height}` }}>
        <Image
          {...collectionImage}
          alt={alt}
          preload={preload}
          style={{
            width: `${collectionImage.width / width * 100}%`,
            left: `${-crop.x / width * 100}%`,
            top: `${-crop.y / height * 100}%`,
          }}
        />
      </span>
    </span>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="shell section-space order-grid">
        <div>
          <h2 id="contact-title">Contact Boisob</h2>
          <p>Boisob.com is an online bookshop delivering across Bangladesh. Get in touch for book availability or delivery questions.</p>
        </div>
        <ContactDetails />
      </div>
    </section>
  );
}

export function ContactDetails() {
  return (
    <dl className="contact-details">
      <div>
        <dt>Phone</dt>
        <dd><a href={phone.href}>{phone.label}</a></dd>
      </div>
      <div>
        <dt>Email</dt>
        <dd><a href={`mailto:${email}`}>{email}</a></dd>
      </div>
      <div>
        <dt>Facebook</dt>
        <dd><a href={facebookPage}>Boisob.com on Facebook</a></dd>
      </div>
    </dl>
  );
}

export function CompanyPage({ path, title, description, children }: {
  path: "/about/" | "/employee/" | "/contact/";
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <div className="paper-header"><Navigation current={path} /></div>
      <main id="main">
        <section className="paper-hero" aria-labelledby="company-heading">
          <div className="shell section-space company-intro">
            <h1 id="company-heading">{title}</h1>
            <p>{description}</p>
          </div>
        </section>
        {children}
      </main>
    </>
  );
}
