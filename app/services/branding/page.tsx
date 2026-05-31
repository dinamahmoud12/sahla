import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function Branding() {
  return (
    <ServiceLayout title="Branding" slug="branding" images={["project1.jpg","project2.jpg","project3.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Create A Memorable Brand</h2>
          <p>Logo, identity systems and brand guidelines.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
