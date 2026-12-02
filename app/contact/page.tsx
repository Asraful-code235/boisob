import { CompanyPage, ContactDetails } from "../components";
import { contactPath, offices, pageMetadata } from "../site";

const description = "Contact Boisob by phone, email, or Facebook. Find the address of our Cumilla Head Office and Dhaka Sub-Branch.";

export const metadata = pageMetadata({ title: "Contact & Office Addresses", description, path: contactPath });

export default function ContactPage() {
  return (
    <CompanyPage path={contactPath} title="Contact Boisob" description={description}>
      <section className="shell section-space order-grid" aria-labelledby="contact-methods">
        <div className="company-content">
          <h2 id="contact-methods">Get in touch</h2>
          <p>For book availability, orders, and delivery questions, contact us by phone, email, or Facebook.</p>
        </div>
        <ContactDetails />
      </section>
      <section className="order-section" aria-labelledby="offices-title">
        <div className="shell section-space">
          <h2 id="offices-title">Our offices</h2>
          <div className="office-grid">
            {offices.map(({ name, streetAddress, addressLocality }) => (
              <div className="office" key={name}>
                <h3>{name}</h3>
                <address>{streetAddress}<br />{addressLocality}, Bangladesh</address>
              </div>
            ))}
          </div>
        </div>
      </section>
    </CompanyPage>
  );
}
