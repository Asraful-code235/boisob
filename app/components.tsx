import Image from "next/image";
import Link from "next/link";
import { booksPath, orderUrl } from "./site";
import type { studyBooks } from "./study-books";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Boisob home">
      <Image src="/icon.png" alt="" width={35} height={35} />
      <span>Boisob<span className="wordmark-dot">.</span></span>
    </Link>
  );
}

export function Navigation({ current }: { current: "home" | "books" }) {
  return (
    <header className="site-header shell">
      <Wordmark />
      <nav aria-label="Main navigation">
        <Link href="/" aria-current={current === "home" ? "page" : undefined}>Home</Link>
        <Link href={booksPath} aria-current={current === "books" ? "page" : undefined}>IELTS Books</Link>
      </nav>
      <BuyLink className="button button--header" />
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
        <Image src={book.cover} width={166} height={228} alt={book.coverAlt} />
      </div>
      <div className="shelf-copy">
        <p className="category">{book.category}</p>
        <h3>{book.title}</h3>
        <p>{book.description}</p>
      </div>
    </>
  );
}
