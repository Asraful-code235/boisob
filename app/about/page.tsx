import Link from "next/link";
import { CompanyPage } from "../components";
import { booksPath, contactPath, pageMetadata } from "../site";

const path = "/about/";
const description = "Boisob is an independent online bookshop based in Cumilla, with a sub-branch in Dhaka and delivery across Bangladesh.";

export const metadata = pageMetadata({ title: "About Our Bookshop in Bangladesh", description, path });

export default function AboutPage() {
  return (
    <CompanyPage path={path} title="About Boisob" description={description}>
      <section className="shell section-space company-content" aria-labelledby="bookshop-title">
        <h2 id="bookshop-title">Books for IELTS preparation</h2>
        <p>Our collection includes Cambridge IELTS Academic practice tests, writing guides, and speaking resources. You can browse the collection online and message us on Facebook to confirm availability, pricing, and delivery.</p>
        <div className="actions">
          <Link className="button" href={booksPath}>Explore IELTS books</Link>
          <Link className="button button--outline" href={contactPath}>Contact Boisob</Link>
        </div>
      </section>
    </CompanyPage>
  );
}
