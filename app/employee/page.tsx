import Image from "next/image";
import Link from "next/link";
import { Navigation } from "../components";
import { contactPath, email, pageMetadata } from "../site";

const path = "/employee/";
const description = "Meet the Boisob team, including Mariom Begum, Shourov Shikder, and Tania Akter.";

export const metadata = pageMetadata({ title: "Our Team", description, path });

const employees = [
  {
    id: "mariom-begum",
    name: "Mariom Begum",
    designation: "Assistant Manager, Digital Marketing & Sales Growth",
    portrait: { width: 450, height: 570 },
  },
  {
    id: "shourov-shikder",
    name: "Shourov Shikder",
    designation: "Assistant Manager",
    portrait: { width: 450, height: 563 },
  },
  {
    id: "tania-akter",
    name: "Tania Akter",
    designation: "Senior Executive, Digital Marketing & Sales Growth",
    portrait: { width: 413, height: 531 },
  },
];

export default function EmployeePage() {
  return (
    <>
      <div className="paper-header"><Navigation current={path} /></div>
      <main id="main">
        <div className="team-intro paper-hero">
          <div className="shell">
            <h1 id="team-heading">Meet the Boisob team</h1>
          </div>
        </div>
        <section className="shell team-grid" aria-labelledby="team-heading">
          {employees.map(({ id, name, designation, portrait }) => (
            <article className="employee-profile" key={id} aria-labelledby={id}>
              <Image src={`/images/${id}.webp`} {...portrait} alt={`Portrait of ${name}`} />
              <div className="employee-details">
                <h2 id={id}>{name}</h2>
                <p>{designation}</p>
              </div>
            </article>
          ))}
        </section>
        <section className="order-section" aria-labelledby="team-contact-title">
          <div className="shell team-contact company-content">
            <div>
              <h2 id="team-contact-title">Reach the Boisob team</h2>
              <p>Email <a href={`mailto:${email}`}>{email}</a> to reach a team member.</p>
            </div>
            <Link className="button button--outline" href={contactPath}>See office details</Link>
          </div>
        </section>
      </main>
    </>
  );
}
