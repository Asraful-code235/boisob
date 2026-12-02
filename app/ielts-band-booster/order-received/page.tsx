import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../../components";
import { bandBoosterPath, contactPath } from "../../site";
import "@fontsource/noto-sans-bengali/bengali-400.css";
import "@fontsource/noto-sans-bengali/bengali-700.css";

export const metadata: Metadata = {
  title: "অর্ডার পাঠানো হয়েছে | Boisob",
  robots: { index: false, follow: false },
};

export default function OrderReceivedPage() {
  return (
    <>
      <div className="paper-header"><Navigation current={bandBoosterPath} /></div>
      <main id="main" className="booster-page paper-hero" lang="bn-BD">
        <div className="shell section-space company-intro">
          <h1>অর্ডারের অনুরোধ পাঠানো হয়েছে</h1>
          <p>ধন্যবাদ। Boisob আপনার দেওয়া নম্বরে যোগাযোগ করে অর্ডার ও ডেলিভারি নিশ্চিত করবে।</p>
          <div className="actions">
            <Link className="button" href={bandBoosterPath}>প্যাকেজে ফিরে যান</Link>
            <Link className="button button--outline" href={contactPath}>যোগাযোগ করুন</Link>
          </div>
        </div>
      </main>
    </>
  );
}
