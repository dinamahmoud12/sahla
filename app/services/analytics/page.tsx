import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function Analytics() {
  return (
    <ServiceLayout title="Analytics" slug="analytics" images={["project1.jpg","project2.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Data & Analytics</h2>
          <p>Tracking, dashboards and growth experimentation.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
