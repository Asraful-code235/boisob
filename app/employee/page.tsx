import Image from "next/image";
import Link from "next/link";
import { CompanyPage } from "../components";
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
    <CompanyPage path={path} title="Employee" description="Meet the Boisob team.">
      <section className="shell section-space" aria-label="Boisob employees">
        {employees.map(({ id, name, designation, portrait }) => (
          <article className="employee-profile" key={id} aria-labelledby={id}>
            <Image src={`/images/${id}.webp`} {...portrait} alt={`Portrait of ${name}`} />
            <div>
              <h2 id={id}>{name}</h2>
              <p>{designation}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="order-section" aria-labelledby="team-title">
        <div className="shell section-space company-content">
          <h2 id="team-title">Reach the Boisob team</h2>
          <p>Email <a href={`mailto:${email}`}>{email}</a> if you need to reach a specific team member.</p>
          <div className="actions">
            <Link className="button button--outline" href={contactPath}>See office details</Link>
          </div>
        </div>
      </section>
    </CompanyPage>
  );
}
