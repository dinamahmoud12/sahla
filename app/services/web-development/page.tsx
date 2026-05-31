import Link from "next/link";
import ServiceGallery from "../../components/ServiceGallery";

export default function WebDevelopment() {
  return (
    <main>
      <section className="section service-hero">
        <div className="container section-head">
          <span>Website Development</span>
          <h2>Professional Website Development</h2>
          <p>Modern websites built to grow your business.</p>
        </div>
        <div className="container service-hero-grid">
          <div className="service-hero-copy">
            <h3>Build a website that converts visitors into customers.</h3>
            <p>
              At Sahla Media Production we build modern, fast and SEO-friendly websites
              that help businesses generate more leads and establish a strong online presence.
            </p>
            <p>
              Our development process focuses on performance, usability, and brand
              storytelling so your website looks great and performs even better.
            </p>
          </div>
          <div className="service-hero-card">
            <div className="service-badge">Website Development</div>
            <h3>Launch your digital presence with confidence.</h3>
            <p>
              We deliver polished, user-friendly websites with a professional
              design system and future-ready architecture.
            </p>
          </div>
        </div>
        <div className="container service-hero-image">
          <img
            src="/services/web-development/hero.jpg"
            alt="Website Development"
          />
        </div>
      </section>

      <section className="section service-about">
        <div className="container section-head">
          <span>About Service</span>
          <h2>Why choose our web development service?</h2>
          <p>
            Our websites are created to support growth, improve credibility,
            and generate measurable results for your business.
          </p>
        </div>
      </section>

      <section className="section service-features">
        <div className="container section-head">
          <span>Features</span>
          <h2>Everything included in your website project</h2>
        </div>
        <div className="container feature-grid">
          <div className="feature-card">Responsive Design</div>
          <div className="feature-card">SEO Optimized</div>
          <div className="feature-card">Fast Performance</div>
          <div className="feature-card">Admin Dashboard</div>
          <div className="feature-card">Advanced Security</div>
          <div className="feature-card">Modern UI/UX</div>
        </div>
      </section>

      <section className="section service-process">
        <div className="container section-head">
          <span>Process</span>
          <h2>Our website development process</h2>
        </div>
        <div className="container process-grid">
          <div className="process-step">
            <span>01</span>
            <h3>Discovery</h3>
          </div>
          <div className="process-step">
            <span>02</span>
            <h3>Planning</h3>
          </div>
          <div className="process-step">
            <span>03</span>
            <h3>Design</h3>
          </div>
          <div className="process-step">
            <span>04</span>
            <h3>Development</h3>
          </div>
          <div className="process-step">
            <span>05</span>
            <h3>Testing</h3>
          </div>
          <div className="process-step">
            <span>06</span>
            <h3>Launch</h3>
          </div>
        </div>
      </section>

      <section className="section service-portfolio">
        <div className="container section-head">
          <span>Portfolio Gallery</span>
          <h2>Recent Web Development Projects</h2>
        </div>
        <div className="container">
          <ServiceGallery
            images={[
              "/services/web-development/project1.jpg",
              "/services/web-development/project2.jpg",
              "/services/web-development/project3.jpg",
              "/services/web-development/project4.jpg",
              "/services/web-development/project5.jpg",
              "/services/web-development/project6.jpg",
            ]}
          />
        </div>
      </section>

      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Ready To Build Your Website?</h2>
          <p>
            Contact our team today and get a free consultation.
          </p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">
              Call Now
            </Link>
            <Link href="mailto:info@sahla.com" className="btn btn-outline">
              Email Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
