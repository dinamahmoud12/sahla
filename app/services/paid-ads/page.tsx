import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function PaidAds() {
  return (
    <ServiceLayout title="Paid Ads" slug="paid-ads" images={["project1.jpg","project2.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Scale Quickly with Paid Campaigns</h2>
          <p>Performance-driven advertising across platforms.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
