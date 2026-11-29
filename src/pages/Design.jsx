import { ArrowUpRight } from "lucide-react";
import PortfolioGallery from "../components/PortfolioGallery";
import CTA from "../components/CTA";
import "../styles/design.css";

const services = [
  {
    number: "01",
    title: "CREATIVE DIRECTION AND STRATEGY",
    subtitle: "Brand Positioning",
    description:
      "Building distinctive brand identities with a clear visual language and a voice that makes brands recognizable.",
  },
  {
    number: "02",
    title: "VISUAL VOCABULARY",
    subtitle: "Exhibition Guidelines",
    description:
      "Defining the direction, personality and positioning that give every brand a meaningful place in its world.",
  },
  {
    number: "03",
    title: "PRINT AND DIGITAL DESIGN",
    subtitle: "Collaterals",
    description:
      "Creating a consistent visual system that brings brand stories to life across different experiences.",
  },
];

function Design() {
  return (
    <div className="design-page">
      <section className="design-hero">
        <div className="design-hero-content">
          <span className="design-eyebrow">
            <span className="eyebrow-dot"></span>
            DECODING BRANDING
          </span>

          <h1 className="design-hero-title">
            DESIGN
            <span>Brand Identity Design</span>
            <span className="title-highlight">Tone Of Voice</span>
          </h1>

          <p className="design-hero-description">
            We build meaningful brand identities, create distinctive visual
            experiences and shape ideas into brands that connect with people.
          </p>
        </div>

        <div className="design-hero-bottom">
          <span>STRATEGY / IDENTITY / DIGITAL</span>

          <a href="#design-services" className="scroll-indicator">
            SCROLL TO EXPLORE
            <span>↓</span>
          </a>

          <span>EST. INDEPENDENTLY</span>
        </div>
      </section>

      <section className="design-services" id="design-services">
        <div className="services-header">
          <span className="section-eyebrow">
            <span className="eyebrow-dot"></span>
            01 / WHAT WE DO
          </span>

          <h2 className="services-heading">
            THINKING BEYOND
            <span>
              THE ORDINARY<span className="title-highlight">.</span>
            </span>
          </h2>

          <p className="services-intro">
            From the first spark of an idea to the final expression, we create
            thoughtful brand experiences that leave a mark.
          </p>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <article className="service-item" key={service.number}>
              <span className="service-number">{service.number}</span>

              <div className="service-content">
                <h3>{service.title}</h3>
                <span className="service-subtitle">{service.subtitle}</span>
              </div>

              <p className="service-description">{service.description}</p>

              <div className="service-arrow">
                <ArrowUpRight size={25} />
              </div>
            </article>
          ))}
        </div>

        <div className="services-footer">
          <span>OUR APPROACH</span>
          <span>IDEAS INTO IMPACT — CULTRE BOAT</span>
        </div>
      </section>

      <PortfolioGallery />
      <CTA />
    </div>
  );
}

export default Design;
