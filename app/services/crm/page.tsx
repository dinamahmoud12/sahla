import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function CRM() {
  return (
    <ServiceLayout title="CRM" slug="crm" images={["project1.jpg","project2.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>CRM Integration & Automation</h2>
          <p>Streamline customer journeys and automate workflows.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
