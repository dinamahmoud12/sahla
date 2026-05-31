import Link from "next/link";

export default function Services() {
  return (
    <main>
      <section className="section">
        <div className="container section-head">
          <span>Services</span>
          <h2>Explore Our Service Solutions</h2>
          <p>
            Discover the core services offered by Sahla Media Production.
            Start with our most popular Website Development package.
          </p>
        </div>
        <div className="container services-grid">
          <Link href="/services/web-development" className="service-card-link">
            <article className="service-card">
              <div className="service-icon">
                <span>🌐</span>
              </div>
              <h3>Website Development</h3>
              <p>
                Launch a modern, responsive website designed to grow your business.
              </p>
            </article>
          </Link>
          <Link href="/services/ecommerce" className="service-card-link">
            <article className="service-card">
              <div className="service-icon">
                <span>🛒</span>
              </div>
              <h3>Ecommerce Development</h3>
              <p>
                Build a high-converting online store with secure checkout and product management.
              </p>
            </article>
          </Link>
        </div>
      </section>
    </main>
  );
}