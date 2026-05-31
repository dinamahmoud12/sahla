"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  FaGlobe,
  FaShoppingCart,
  FaMobileAlt,
  FaSearch,
  FaBullhorn,
  FaChartLine,
  FaPenNib,
  FaPalette,
  FaCamera,
  FaVideo,
  FaUsersCog,
  FaPhotoVideo,
  FaBrain,
  FaBolt,
  FaHandshake,
  FaGem,
} from "react-icons/fa";

export default function Home() {

  const [menuOpen, setMenuOpen] =
    useState(false);

  const [selectedImage, setSelectedImage] =
    useState<string | null>(null);

  const contentMap = {
    en: {
      dir: "ltr",
      brandDesc: "Digital Marketing Agency",
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      quote: "Get Quote",

      heroBadge: "Digital Marketing Agency",
      heroTitle1: "We Build Your",
      heroTitle2: "Digital Presence",
      heroText: "We create stunning digital experiences that help brands grow and achieve real results through modern marketing strategies.",

      start: "Start Your Project",
      works: "View Projects",

      stat1: "Happy Clients",
      stat2: "Ad Campaigns",
      stat3: "Years Experience",

      heroCardTitle: "We Help You Build A Strong Brand",
      heroCard1: "Modern websites and ecommerce stores.",
      heroCard2: "Ad campaigns that achieve real results.",
      heroCard3: "Professional videos and creative content.",

      freeConsult: "Book Free Consultation",

      aboutBadge: "About Us",

      aboutText1: "Sahla Media Production is more than just a digital marketing agency — we are a creative growth partner helping brands build a powerful digital presence.",

      aboutText2: "We provide integrated media production and marketing solutions that combine creativity, strategy and modern technology to deliver real results.",

      aboutText3: "Our services include social media management, video production, branding, advertising campaigns, website development and creative content creation.",

      aboutText4: "Our mission is to help businesses grow faster, look more professional and connect with their audience through high-quality digital experiences.",

      servicesTitle: "Integrated Digital Solutions",
      servicesText: "Everything you need to build a strong digital presence in one place.",

      service1: "Web Design",
      service1Text: "Fast professional websites responsive on all devices.",
      service2: "Social Media Management",
      service2Text: "Professional content and marketing campaigns that increase sales.",
      service3: "Video Production",
      service3Text: "Creative videos that reflect your brand identity.",
      service4: "SEO",
      service4Text: "Improve search ranking and reach more customers.",

      footerText: "Digital marketing and media production agency providing creative growth solutions.",
      quickLinks: "Quick Links",
      footerContact: "Contact",
      rights: "All Rights Reserved © 2026 Sahla Media Production",
    }
  } as const;

  const content = contentMap.en;

  useEffect(() => {
    const particles = document.querySelectorAll(".logo-dot");

    const moveCursor = (e: MouseEvent) => {
      const x = e.clientX;
      const y = e.clientY;

      particles.forEach((particle) => {
        const dot = particle as HTMLElement;
        const rect = dot.getBoundingClientRect();
        const dotX = rect.left + rect.width / 2;
        const dotY = rect.top + rect.height / 2;
        const dx = dotX - x;
        const dy = dotY - y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 180) {
          const force = (180 - distance) / 10;
          const moveX = (dx / distance) * force;
          const moveY = (dy / distance) * force;
          dot.style.transform = `translate(${moveX}px, ${moveY}px)`;
        } else {
          dot.style.transform = `translate(0px,0px)`;
        }
      });
    };

    window.addEventListener("mousemove", moveCursor);

    const reveals = document.querySelectorAll(
      ".reveal"
    );

    const revealOnScroll = () => {
      reveals.forEach((el) => {
        const windowHeight = window.innerHeight;
        const top = el.getBoundingClientRect().top;

        if (top < windowHeight - 100) {
          el.classList.add("active-reveal");
        }
      });
    };

    window.addEventListener("scroll", revealOnScroll);

    revealOnScroll();

    const loader =
      document.querySelector(
        ".loader-screen"
      ) as HTMLElement;

    setTimeout(() => {

      if (loader) {

        loader.style.opacity = "0";

        setTimeout(() => {

          loader.style.display = "none";

        }, 800);
      }

    }, 2200);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("scroll", revealOnScroll);
    };
  }, []);

  return (
    <>
      <div className="loader-screen">
        <div className="loader-content">

          <img
            src="/image/logo.png"
            alt="Sahla"
            className="loader-logo"
          />

          <div className="loader-line"></div>

          <p>Loading Experience...</p>

        </div>
      </div>

      <main dir={content.dir}>

      <header className="site-header">
        <div className="container header-inner">
          <a className="brand" href="/">
            <img src="/image/logo.png" alt="Sahla Media Production" />
            <div>
              <span className="brand-name">Sahla Media Production</span>
              <small>{content.brandDesc}</small>
            </div>
          </a>

          <nav className="main-nav">
            <a href="/">{content.home}</a>
            <a href="#about">{content.about}</a>
            <a href="#services">{content.services}</a>
            <a href="#projects">{content.projects}</a>
            <a href="#contact">{content.contact}</a>
          </nav>

          <button
            className="nav-toggle"
            aria-label="Open Menu"
            onClick={() =>
              setMenuOpen(!menuOpen)
            }
          >

            {menuOpen ? "✕" : "☰"}

          </button>

          <div
            className={`mobile-menu ${
              menuOpen ? "show-menu" : ""
            }`}
          >

            <a
              href="#about"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              About
            </a>

            <a
              href="#services"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              Services
            </a>

            <a
              href="#projects"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              Portfolio
            </a>

            <a
              href="#reviews"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              Reviews
            </a>

            <a
              href="#contact"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              Contact
            </a>

          </div>

          <a href="#contact" className="btn btn-primary">{content.quote}</a>
        </div>
      </header>

      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">{content.heroBadge}</span>
            <h1 className="hero-title">
              {content.heroTitle1}
              <span> {content.heroTitle2}</span>
            </h1>
            <p>{content.heroText}</p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary">{content.start}</a>
              <a href="#projects" className="btn btn-outline">{content.works}</a>
            </div>
            <div className="hero-stats">
              <div>
                <strong>+250</strong>
                <span>{content.stat1}</span>
              </div>
              <div>
                <strong>+500</strong>
                <span>{content.stat2}</span>
              </div>
              <div>
                <strong>+6</strong>
                <span>{content.stat3}</span>
              </div>
            </div>
          </div>

          <div className="hero-card">
            <h2>{content.heroCardTitle}</h2>
            <ul>
              <li>{content.heroCard1}</li>
              <li>{content.heroCard2}</li>
              <li>{content.heroCard3}</li>
            </ul>
            <a href="#contact" className="btn btn-primary">{content.freeConsult}</a>
          </div>
        </div>
      </section>

      <section id="about" className="section reveal about-section">
        <div className="container about-grid">
          <div className="about-content">
            <span className="section-badge">{content.aboutBadge}</span>
            <h2 className="about-title">Sahla Media Production</h2>
            <p className="about-text">{content.aboutText1}</p>
            <p className="about-text">{content.aboutText2}</p>
            <p className="about-text">{content.aboutText3}</p>
            <p className="about-text">{content.aboutText4}</p>
          </div>
          <div className="about-visual">
            <div className="logo-wrapper">
              <div className="logo-ring"></div>
              <div className="logo-ring logo-ring-2"></div>
              <span className="logo-dot d1"></span>
              <span className="logo-dot d2"></span>
              <span className="logo-dot d3"></span>
              <span className="logo-dot d4"></span>
              <span className="logo-dot d5"></span>
              <span className="logo-dot d6"></span>
              <span className="logo-dot d7"></span>
              <span className="logo-dot d8"></span>
              <span className="logo-dot d9"></span>
              <span className="logo-dot d10"></span>
              <span className="logo-dot d11"></span>
              <span className="logo-dot d12"></span>
              <img src="/image/logo.png" alt="Sahla Logo" className="about-logo" />
            </div>
          </div>
        </div>
      </section>

      <section
        id="services"
        className="section"
      >
        <div className="container section-head">

          <span>Our Services</span>

          <h2>
            Discover What We Can Do For You
          </h2>

          <p>
            Creative solutions designed to help your business grow,
            attract customers, and build a strong digital presence.
          </p>

        </div>

        <div className="container services-grid">

          <Link href="/services/web-development" className="service-card-link">
            <article className="service-card">
              <div className="service-icon">
                <FaGlobe />
              </div>
              <h3>Website Development</h3>
              <p>
                Modern, responsive, and high-performance websites
                tailored to your business goals.
              </p>
            </article>
          </Link>

          <article className="service-card">
            <div className="service-icon">
              <FaShoppingCart />
            </div>
            <h3>E-Commerce Stores</h3>
            <p>
              Professional online stores designed to increase sales
              and enhance customer experience.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaMobileAlt />
            </div>
            <h3>Mobile Applications</h3>
            <p>
              Custom Android & iOS applications with modern UI/UX
              and seamless functionality.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaSearch />
            </div>
            <h3>SEO Optimization</h3>
            <p>
              Improve your search rankings and attract more customers
              through advanced SEO strategies.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaBullhorn />
            </div>
            <h3>Social Media Management</h3>
            <p>
              Content creation, planning, and audience engagement
              across all social platforms.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaChartLine />
            </div>
            <h3>Paid Advertising</h3>
            <p>
              Facebook, Instagram, Google Ads and targeted campaigns
              focused on real results.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaPenNib />
            </div>
            <h3>Content Creation</h3>
            <p>
              Creative copywriting and content strategies that
              strengthen your brand voice.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaPalette />
            </div>
            <h3>Brand Identity</h3>
            <p>
              Logo design, visual identity systems, and complete
              branding solutions.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaCamera />
            </div>
            <h3>Product Photography</h3>
            <p>
              Professional product photography that increases trust
              and improves conversions.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaVideo />
            </div>
            <h3>Video Production</h3>
            <p>
              Promotional videos, commercials, and motion graphics
              designed to capture attention.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaUsersCog />
            </div>
            <h3>CRM Solutions</h3>
            <p>
              Smart customer management systems that help improve
              sales and customer satisfaction.
            </p>
          </article>

          <article className="service-card">
            <div className="service-icon">
              <FaPhotoVideo />
            </div>
            <h3>Media Production</h3>
            <p>
              Full-service media production from planning and filming
              to editing and final delivery.
            </p>
          </article>

        </div>
      </section>

      {/* PORTFOLIO */}
      <section id="projects" className="section portfolio-section">
        <div className="container section-head">
          <span>{content.projects}</span>
          <h2>Our Latest Creative Projects</h2>
          <p>A selection of Sahla Media Production's work in photography, production and digital marketing.</p>
        </div>
        <div className="container portfolio-grid">
          <div
            className="portfolio-card"
            onClick={() =>
              setSelectedImage("/image/project1.jpg")
            }
          >
            <img src="/image/project1.jpg" alt="" />
            <div className="portfolio-overlay">
              <span>Product Photography</span>
              <h3>Product Photography</h3>
            </div>
          </div>
          <div
            className="portfolio-card"
            onClick={() =>
              setSelectedImage("/image/project2.jpg")
            }
          >
            <img src="/image/project2.jpg" alt="" />
            <div className="portfolio-overlay">
              <span>Social Media Management</span>
              <h3>Social Media Campaign</h3>
            </div>
          </div>
          <div
            className="portfolio-card"
            onClick={() =>
              setSelectedImage("/image/project3.jpg")
            }
          >
            <img src="/image/project3.jpg" alt="" />
            <div className="portfolio-overlay">
              <span>Commercial Video</span>
              <h3>Commercial Video Production</h3>
            </div>
          </div>
          <div
            className="portfolio-card"
            onClick={() =>
              setSelectedImage("/image/project4.jpg")
            }
          >
            <img src="/image/project4.jpg" alt="" />
            <div className="portfolio-overlay">
              <span>Branding</span>
              <h3>Brand Identity Design</h3>
            </div>
          </div>
        </div>
      </section>
      {/* WHY - inserted */}
      <section className="section reveal why-section">

        <div className="container section-head">

          <span>Why Choose Us</span>

          <h2>
            Why Brands Choose Sahla Media
          </h2>

          <p>
            We combine creativity, strategy and technology
            to deliver powerful digital experiences.
          </p>

        </div>

        <div className="container why-grid">

          <div className="why-card">

            <div className="why-icon">
              <FaBrain />
            </div>

            <h3>Creative Strategy</h3>

            <p>
              Innovative concepts and unique strategies that make your brand stand out.
            </p>

          </div>

          <div className="why-card">

            <div className="why-icon">
              <FaBolt />
            </div>

            <h3>Fast Delivery</h3>

            <p>
              Scalable marketing solutions designed to accelerate business growth.
            </p>

          </div>

          <div className="why-card">

            <div className="why-icon">
              <FaHandshake />
            </div>

            <h3>Client Support</h3>

            <p>
              Dedicated account management and ongoing support for every campaign.
            </p>

          </div>

          <div className="why-card">

            <div className="why-icon">
              <FaGem />
            </div>

            <h3>Premium Quality</h3>

            <p>
              Premium production, branding and marketing services with exceptional quality.
            </p>

          </div>

        </div>

      </section>

      <section className="section reveal stats-section">

        <div className="container stats-grid">

          <div className="stat-box">

            <h2>250+</h2>

            <p>Happy Clients</p>

          </div>

          <div className="stat-box">

            <h2>500+</h2>

            <p>Marketing Campaigns</p>

          </div>

          <div className="stat-box">

            <h2>1200+</h2>

            <p>Creative Designs</p>

          </div>

          <div className="stat-box">

            <h2>6+</h2>

            <p>Years Experience</p>

          </div>

        </div>

      </section>

      {/* REVIEWS */}

      <section className="section reveal reel-section">

        <div className="container reel-grid">

          <div className="reel-content">

            <span className="section-badge">
              Creative Reel
            </span>

            <h2 className="about-title">
              We Create Visual Stories
            </h2>

            <p className="about-text">

              Professional production,
              cinematic editing and
              creative storytelling that
              makes your brand unforgettable.

            </p>

            <a
              href="https://www.instagram.com/sahla_media_production/"
              target="_blank"
              className="btn btn-primary"
            >
              Watch More
            </a>

          </div>

          <div className="video-box">

            <video
              autoPlay
              muted
              loop
              playsInline
            >

              <source
                src="/video/reel.mp4"
                type="video/mp4"
              />

            </video>

            <div className="video-glow"></div>

          </div>

          <div className="video-box">

            <video
              autoPlay
              muted
              loop
              playsInline
            >

              <source
                src="/video/reel1.mp4"
                type="video/mp4"
              />

            </video>

            <div className="video-glow"></div>

          </div>

        </div>

      </section>
      <section id="reviews" className="section reveal reviews-section">
        <div className="container section-head">
          <span>Client Reviews</span>
          <h2>What Our Clients Say</h2>
          <p>We take pride in our clients' trust and the success of the projects we've delivered.</p>
        </div>
        <div className="container reviews-grid">
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>Very professional team and excellent communication; they helped us grow our brand and achieve strong social results.</p>
            <div className="review-user">
              <img src="/image/client1.jpg" alt="" />
              <div>
                <h4>Ahmed Khaled</h4>
                <span>Restaurant Owner</span>
              </div>
            </div>
          </div>
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>Video production and ads exceeded expectations; quality and creativity are outstanding.</p>
            <div className="review-user">
              <img src="/image/client2.jpg" alt="" />
              <div>
                <h4>Sara Mohamed</h4>
                <span>Fashion Brand</span>
              </div>
            </div>
          </div>
          <div className="review-card">
            <div className="review-stars">★★★★★</div>
            <p>The best company we've worked with for ad campaigns and brand identity design.</p>
            <div className="review-user">
              <img src="/image/client3.jpg" alt="" />
              <div>
                <h4>Mostafa Ali</h4>
                <span>Real Estate Company</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="contact" className="section reveal contact-section">
        <div className="container">
          <div className="contact-box">
            <h2>Get In Touch</h2>
            <p>Sahla Media Production</p>
            <div className="contact-grid">
              <a href="tel:01061359100" className="contact-card">
                <i className="fas fa-phone-alt"></i>
                <div>
                  <strong>Call Us</strong>
                  <span>01061359100</span>
                </div>
              </a>
              <a href="tel:01011881414" className="contact-card">
                <i className="fas fa-phone-alt"></i>
                <div>
                  <strong>Call Us</strong>
                  <span>01011881414</span>
                </div>
              </a>
              <a href="https://web.facebook.com/profile.php?id=61582255486681" target="_blank" rel="noopener noreferrer" className="contact-card">
                <i className="fab fa-facebook-f"></i>
                <div>
                  <strong>Facebook</strong>
                  <span>Sahla Media Production</span>
                </div>
              </a>
              <a href="https://www.instagram.com/sahla_media_production/" target="_blank" rel="noopener noreferrer" className="contact-card">
                <i className="fab fa-instagram"></i>
                <div>
                  <strong>Instagram</strong>
                  <span>@sahla_media_production</span>
                </div>
              </a>
              <a href="https://www.tiktok.com/@sahlamediaproduction" target="_blank" rel="noopener noreferrer" className="contact-card">
                <i className="fab fa-tiktok"></i>
                <div>
                  <strong>TikTok</strong>
                  <span>@sahlamediaproduction</span>
                </div>
              </a>
              <a href="https://www.behance.net/Sahlamediaproudction" target="_blank" rel="noopener noreferrer" className="contact-card">
                <i className="fab fa-behance"></i>
                <div>
                  <strong>Behance</strong>
                  <span>Sahla Media Production</span>
                </div>
              </a>
              <a href="https://maps.app.goo.gl/XURMUAEoGsTBDQJr5?g_st=awb" target="_blank" rel="noopener noreferrer" className="contact-card">
                <i className="fas fa-location-dot"></i>
                <div>
                  <strong>Cairo Branch</strong>
                  <span>New Cairo, Fifth Settlement</span>
                </div>
              </a>
              <a href="https://www.google.com/maps?q=31.25003433227539,29.98113250732422&z=17&hl=ar" target="_blank" rel="noopener noreferrer" className="contact-card">
                <i className="fas fa-location-dot"></i>
                <div>
                  <strong>Alexandria Branch</strong>
                  <span>Open location on map</span>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="section clients-section">

        <div className="container">

          <div className="section-head">

            <span>Our Clients</span>

            <h2>
              Trusted By Amazing Brands
            </h2>

            <p>
              We are proud to work with
              companies and brands from
              different industries.
            </p>

          </div>

        </div>

        <div className="clients-slider">

          <div className="clients-track">

            {[
              "client1.png",
              "client2.png",
              "client3.png",
              "client4.png",
              "client5.png",
              "client6.png",
              "client1.png",
              "client2.png",
              "client3.png",
              "client4.png",
              "client5.png",
              "client6.png",
            ].map((logo, i) => (

              <div
                className="client-card"
                key={i}
              >

                <img
                  src={`/image/clients/${logo}`}
                  alt=""
                />

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* MAPS SECTION */}

      <section className="section maps-section">

        <div className="container">

          <div className="section-head">

            <span>Locations</span>

            <h2>Visit Our Branches</h2>

          </div>

          <div className="maps-grid">

            <div className="map-card">

              <h3>📍 Cairo Branch</h3>

              <p>
                New Cairo - Fifth Settlement
                Mohamed Naguib Axis Villa 214
              </p>

              <iframe
                src="https://maps.google.com/maps?q=30.021905,31.492329&z=15&output=embed"
                loading="lazy"
              ></iframe>

            </div>

            <div className="map-card">

              <h3>📍 Alexandria Branch</h3>

              <p>
                Alexandria Office
              </p>

              <iframe
                src="https://maps.google.com/maps?q=31.250034,29.981132&z=15&output=embed"
                loading="lazy"
              ></iframe>

            </div>

          </div>

        </div>

      </section>

      {/* FAQ */}

      <section
        className="section faq-section"
      >

        <div className="container">

          <div className="section-head">

            <span>
              FAQ
            </span>

            <h2>
              Frequently Asked Questions
            </h2>

            <p>
              Answers to the most common questions about our services.
            </p>

          </div>

          <div className="faq-wrapper">

            <details className="faq-item">

              <summary>
                How long does a website take to build?
              </summary>

              <p>
                Most websites are completed within
                1 to 4 weeks depending on the
                project size and requirements.
              </p>

            </details>

            <details className="faq-item">

              <summary>
                Do you provide hosting and domains?
              </summary>

              <p>
                Yes, we can help with hosting,
                domains, deployment and complete
                website setup.
              </p>

            </details>

            <details className="faq-item">

              <summary>
                Do you manage advertising campaigns?
              </summary>

              <p>
                Yes. We create, manage and optimize
                Facebook, Instagram, TikTok and
                Google advertising campaigns.
              </p>

            </details>

            <details className="faq-item">

              <summary>
                Do you offer social media management?
              </summary>

              <p>
                Yes. We handle content creation,
                scheduling, branding and account
                growth strategies.
              </p>

            </details>

            <details className="faq-item">

              <summary>
                Can you create videos and reels?
              </summary>

              <p>
                Absolutely. We provide professional
                video production, photography,
                reels and motion graphics services.
              </p>

            </details>

          </div>

        </div>

      </section>

      <footer className="site-footer" id="contact">

        <div className="footer-glow"></div>

        <div className="container footer-grid">

          <div>

            <img
              src="/image/logo.png"
              alt="Sahla"
              className="footer-logo"
            />

            <p>
              Creative Media Production,
              Digital Marketing,
              Branding & Web Development.
            </p>

            <div className="footer-socials">

              <a
                href="https://web.facebook.com/profile.php?id=61582255486681"
                target="_blank"
              >
                <i className="fab fa-facebook-f"></i>
              </a>

              <a
                href="https://www.instagram.com/sahla_media_production/"
                target="_blank"
              >
                <i className="fab fa-instagram"></i>
              </a>

              <a
                href="https://www.tiktok.com/@sahlamediaproduction"
                target="_blank"
              >
                <i className="fab fa-tiktok"></i>
              </a>

              <a
                href="https://www.behance.net/Sahlamediaproudction"
                target="_blank"
              >
                <i className="fab fa-behance"></i>
              </a>

            </div>

          </div>

          <div>

            <h3>Contact</h3>

            <a href="tel:01061359100">
              📞 01061359100
            </a>

            <a href="tel:01011881414">
              📞 01011881414
            </a>

            <a
              href="https://wa.me/201061359100"
              target="_blank"
            >
              💬 WhatsApp
            </a>

          </div>

          <div>

            <h3>Cairo Branch</h3>

            <p>
              New Cairo - Fifth Settlement
              Mohamed Naguib Axis
              Villa 214
            </p>

            <a
              href="https://maps.app.goo.gl/XURMUAEoGsTBDQJr5"
              target="_blank"
            >
              Open Cairo Location
            </a>

            <br />

            <a
              href="https://www.google.com/maps?q=31.25003433227539,29.98113250732422&z=17&hl=ar"
              target="_blank"
            >
              Alexandria Branch
            </a>

          </div>

        </div>

        <button
          className="back-top"
          onClick={() =>
            window.scrollTo({
              top: 0,
              behavior: "smooth",
            })
          }
        >
          ↑
        </button>

        <p className="footer-copy">
          © 2026 Sahla Media Production.
          All Rights Reserved.
        </p>

      </footer>

        <div className="social-fixed">
          <a href="https://web.facebook.com/profile.php?id=61582255486681" target="_blank" className="social-facebook">
            <i className="fab fa-facebook-f"></i>
          </a>
          <a href="https://www.instagram.com/sahla_media_production/" target="_blank" className="social-instagram">
            <i className="fab fa-instagram"></i>
          </a>
          <a href="https://www.tiktok.com/@sahlamediaproduction" target="_blank" className="social-tiktok">
            <i className="fab fa-tiktok"></i>
          </a>
          <a href="https://www.behance.net/Sahlamediaproudction" target="_blank" className="social-behance">
            <i className="fab fa-behance"></i>
          </a>
        </div>

      <div className="contact-floating">
        <a href="tel:01061359100"><i className="fa-solid fa-phone"></i>01061359100</a>
        <a href="https://maps.app.goo.gl/XURMUAEoGsTBDQJr5?g_st=awb" target="_blank" rel="noopener noreferrer"><i className="fa-solid fa-location-dot"></i>Cairo Branch</a>
      </div>

      <a
        href="https://wa.me/201061359100"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className="fab fa-whatsapp"></i>
      </a>

      {selectedImage && (

        <div
          className="gallery-popup"
          onClick={() =>
            setSelectedImage(null)
          }
        >

          <button
            className="popup-close"
          >
            ✕
          </button>

          <img
            src={selectedImage || ""}
            alt=""
            className="popup-image"
          />

        </div>

      )}

      </main>
    </>
  );
}
