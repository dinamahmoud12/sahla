import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function VideoProduction() {
  return (
    <ServiceLayout title="Video Production" slug="video-production" images={["project1.jpg","project2.jpg","project3.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Professional Video Production</h2>
          <p>From concept to final edit: storytell through motion.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
