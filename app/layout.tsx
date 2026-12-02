import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/newsreader";
import { Wordmark } from "./components";
import { booksPath, facebookPage, phone, siteName, siteUrl } from "./site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  applicationName: siteName,
  robots: { index: true, follow: true, "max-image-preview": "large" },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-BD">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <footer className="site-footer">
          <div className="shell footer-main">
            <div>
              <Wordmark />
              <p>An online bookshop in Bangladesh.</p>
            </div>
            <nav aria-label="Footer navigation">
              <Link href={booksPath}>IELTS Books</Link>
              <a href={facebookPage}>Facebook</a>
              <a href={phone.href}>{phone.label}</a>
            </nav>
          </div>
          <div className="shell footer-bottom">© {siteName}</div>
        </footer>
      </body>
    </html>
  );
}
