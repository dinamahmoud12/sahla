import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function SEO() {
  return (
    <ServiceLayout title="SEO" slug="seo" images={["project1.jpg","project2.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Improve Your Search Rankings</h2>
          <p>Get a free SEO audit and strategy session.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
