import Link from "next/link";
import { CompanyPage } from "../components";
import { bandBoosterPath } from "../site";
import { offerTitle } from "./sections";

export const metadata = {
  title: offerTitle,
  alternates: { canonical: "/" },
  robots: { index: false, follow: true },
};

export default function LegacyBandBoosterPage() {
  return (
    <CompanyPage path={bandBoosterPath} title={offerTitle} description="The Band Booster package and order form are on the Boisob homepage.">
      <div className="shell section-space actions">
        <Link className="button" href="/#order">Order the package</Link>
        <Link className="button button--outline" href="/#included">View package details</Link>
      </div>
    </CompanyPage>
  );
}
