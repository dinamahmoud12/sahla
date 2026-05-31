import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function ContentCreation() {
  return (
    <ServiceLayout title="Content Creation" slug="content-creation" images={["project1.jpg","project2.jpg","project3.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Tell Your Story with High-Quality Content</h2>
          <p>Videos, copy, graphics and full content strategies.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
