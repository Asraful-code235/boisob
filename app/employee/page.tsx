import Link from "next/link";
import { CompanyPage } from "../components";
import { contactPath, email, pageMetadata } from "../site";

const path = "/employee/";
const description = "Contact the Boisob team for employee-related inquiries or help reaching the right office.";

export const metadata = pageMetadata({ title: "Employee Inquiries", description, path });

export default function EmployeePage() {
  return (
    <CompanyPage path={path} title="Employee" description={description}>
      <section className="shell section-space company-content" aria-labelledby="team-title">
        <h2 id="team-title">Reach the Boisob team</h2>
        <p>Email <a href={`mailto:${email}`}>{email}</a> if you need to reach a specific team member.</p>
        <div className="actions">
          <Link className="button button--outline" href={contactPath}>See office details</Link>
        </div>
      </section>
    </CompanyPage>
  );
}
