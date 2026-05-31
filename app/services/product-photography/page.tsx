import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function ProductPhotography() {
  return (
    <ServiceLayout title="Product Photography" slug="product-photography" images={["project1.jpg","project2.jpg","project3.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>High-Quality Product Photography</h2>
          <p>Styled shoots and e-commerce-ready images.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
