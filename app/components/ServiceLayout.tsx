import ServiceGallery from "./ServiceGallery";

type Props = {
  title: string;
  slug: string;
  images?: string[];
  children?: React.ReactNode;
};

export default function ServiceLayout({ title, slug, images = [], children }: Props) {
  return (
    <main>
      <section className="section service-hero">
        <div className="container section-head">
          <span>{title}</span>
          <h2>{title}</h2>
          <p>Professional {title} services tailored for your business.</p>
        </div>
        <div className="container service-hero-grid">
          <div className="service-hero-copy">
            <h3>Build a solution that delivers results.</h3>
            <p>
              We create focused, measurable {title.toLowerCase()} solutions that
              help brands grow and engage their audience.
            </p>
          </div>
          <div className="service-hero-card">
            <div className="service-badge">{title}</div>
            <h3>Launch your digital presence with confidence.</h3>
            <p>Contact us to start your project.</p>
          </div>
        </div>
      </section>

      <section className="section service-about">
        <div className="container section-head">
          <span>About Service</span>
          <h2>Why choose our {title} service?</h2>
          <p>
            Our approach focuses on quality, performance and delivering measurable
            outcomes.
          </p>
        </div>
      </section>

      <section className="section service-features">
        <div className="container section-head">
          <span>Features</span>
          <h2>What's included</h2>
        </div>
        <div className="container feature-grid">
          <div className="feature-card">Strategy</div>
          <div className="feature-card">Execution</div>
          <div className="feature-card">Optimization</div>
          <div className="feature-card">Reporting</div>
        </div>
      </section>

      <section className="section service-portfolio">
        <div className="container section-head">
          <span>Portfolio</span>
          <h2>Selected {title} projects</h2>
        </div>

        <div className="container">
          <ServiceGallery images={images.map((p) => `/services/${slug}/${p}`)} />
        </div>
      </section>

      {children}
    </main>
  );
}
