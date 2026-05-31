import Link from "next/link";
import ServiceGallery from "../../components/ServiceGallery";

export default function EcommercePage() {
  return (
    <main>
      <section className="section service-hero">
        <div className="container section-head">
          <span>Ecommerce Development</span>
          <h2>Build a High-Converting Online Store That Sells 24/7</h2>
          <p>
            At Sahla Media Production, we create powerful eCommerce websites designed
            to increase sales, improve customer experience, and grow your business online.
            From product management to secure payment gateways, we build complete online stores
            tailored to your brand.
          </p>
        </div>
        <div className="container service-hero-grid">
          <div className="service-hero-copy">
            <h3>Launch your store with a smart, secure and scalable eCommerce platform.</h3>
            <p>
              Our team combines beautiful design, fast performance and seamless checkout flows
              to convert visitors into loyal customers.
            </p>
          </div>
          <div className="service-hero-card">
            <div className="service-badge">Ecommerce</div>
            <h3>Your business-ready online store starts here.</h3>
            <p>
              We build stores that look professional, rank well on search engines,
              and deliver a smooth shopping experience across all devices.
            </p>
          </div>
        </div>
      </section>

      <section className="section service-features">
        <div className="container section-head">
          <span>Why Choose Our eCommerce Solutions</span>
          <h2>Drive conversions with a complete online store</h2>
        </div>
        <div className="container feature-grid">
          <div className="feature-card">Secure Payment Integration</div>
          <div className="feature-card">Mobile Friendly</div>
          <div className="feature-card">Fast Performance</div>
          <div className="feature-card">Easy Product Management</div>
          <div className="feature-card">SEO Ready</div>
          <div className="feature-card">Scalable Architecture</div>
        </div>
      </section>

      <section className="section service-process">
        <div className="container section-head">
          <span>Our Development Process</span>
          <h2>From concept to launch and growth</h2>
        </div>
        <div className="container process-grid">
          <div className="process-step">
            <span>01</span>
            <h3>Discovery & Planning</h3>
            <p>Understanding your business goals, products and target audience.</p>
          </div>
          <div className="process-step">
            <span>02</span>
            <h3>Store Design</h3>
            <p>Creating a modern user interface focused on conversions.</p>
          </div>
          <div className="process-step">
            <span>03</span>
            <h3>Development</h3>
            <p>Building a secure and high-performance online store.</p>
          </div>
          <div className="process-step">
            <span>04</span>
            <h3>Testing</h3>
            <p>Ensuring smooth checkout, payment and shopping experience.</p>
          </div>
          <div className="process-step">
            <span>05</span>
            <h3>Launch</h3>
            <p>Deploying your store and making it ready for customers.</p>
          </div>
          <div className="process-step">
            <span>06</span>
            <h3>Growth & Support</h3>
            <p>Continuous support and optimization after launch.</p>
          </div>
        </div>
      </section>

      <section className="section service-faq">
        <div className="container section-head">
          <span>FAQ</span>
          <h2>Common questions about our ecommerce service</h2>
        </div>
        <div className="container faq-grid">
          <div className="faq-card">
            <h3>What platforms do you support?</h3>
            <p>We develop custom stores using modern technologies and scalable solutions.</p>
          </div>
          <div className="faq-card">
            <h3>Can I manage products myself?</h3>
            <p>Yes, you will have a simple dashboard to manage products, orders and customers.</p>
          </div>
          <div className="faq-card">
            <h3>Is the store mobile responsive?</h3>
            <p>Absolutely. Every store is optimized for smartphones, tablets and desktops.</p>
          </div>
          <div className="faq-card">
            <h3>Can you integrate online payments?</h3>
            <p>Yes, we can integrate secure payment gateways and shipping systems.</p>
          </div>
        </div>
      </section>

      <section className="section service-portfolio">
        <div className="container section-head">
          <span>Portfolio</span>
          <h2>Selected Ecommerce Projects</h2>
        </div>
        <div className="container">
          <ServiceGallery
            images={[
              "/services/ecommerce/project1.jpg",
              "/services/ecommerce/project2.jpg",
              "/services/ecommerce/project3.jpg",
            ]}
          />
        </div>
      </section>

      <section className="section service-cta">
        <div className="container cta-box">
          <h2>Ready To Start Selling Online?</h2>
          <p>Launch your online store with Sahla Media Production and turn visitors into customers.</p>
          <div className="cta-actions">
            <Link href="tel:01061359100" className="btn btn-primary">
              Start Your Store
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
