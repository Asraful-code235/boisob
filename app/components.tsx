import Image from "next/image";
import Link from "next/link";
import { booksPath, orderUrl } from "./site";

export function Wordmark() {
  return (
    <Link href="/" className="wordmark" aria-label="Boisob home">
      <Image src="/icon.png" alt="" width={43} height={43} />
      <span>boisob<span className="wordmark-dot">.</span></span>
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
