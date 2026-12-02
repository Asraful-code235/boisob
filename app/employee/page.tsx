import Image from "next/image";
import Link from "next/link";
import { CompanyPage } from "../components";
import { contactPath, email, pageMetadata } from "../site";

const path = "/employee/";
const description = "Meet Mariom Begum, Assistant Manager, Digital Marketing & Sales Growth at Boisob.";

export const metadata = pageMetadata({ title: "Our Team", description, path });

export default function EmployeePage() {
  return (
    <CompanyPage path={path} title="Employee" description="Meet the Boisob team.">
      <section className="shell section-space" aria-labelledby="employee-name">
        <div className="employee-profile">
          <Image src="/images/mariom-begum.webp" width={450} height={570} alt="Portrait of Mariom Begum" />
          <div>
            <h2 id="employee-name">Mariom Begum</h2>
            <p>Assistant Manager, Digital Marketing &amp; Sales Growth</p>
          </div>
        </div>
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
