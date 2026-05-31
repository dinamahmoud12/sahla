import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function MobileApps() {
  return (
    <ServiceLayout title="Mobile Apps" slug="mobile-apps" images={["project1.jpg","project2.jpg","project3.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Build Powerful Mobile Apps</h2>
          <p>We design and develop native & cross-platform apps.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
