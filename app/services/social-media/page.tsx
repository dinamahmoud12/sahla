import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function SocialMedia() {
  return (
    <ServiceLayout title="Social Media" slug="social-media" images={["project1.jpg","project2.jpg","project3.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Grow Your Brand on Social Media</h2>
          <p>Content strategies, ad campaigns and community growth.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
