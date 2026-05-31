import ServiceLayout from "../../components/ServiceLayout";
import Link from "next/link";

export default function UXUI() {
  return (
    <ServiceLayout title="UX / UI" slug="ux-ui" images={["project1.jpg","project2.jpg","project3.jpg"]}>
      <section className="section service-cta">
        <div className="container cta-box">
          <h2>User Experience & Interface Design</h2>
          <p>Design systems, prototypes and user testing.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">Call Now</Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">Email Us</Link>
          </div>
        </div>
      </section>
    </ServiceLayout>
  );
}
