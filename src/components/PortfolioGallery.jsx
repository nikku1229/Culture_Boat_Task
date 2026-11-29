import { ArrowUpRight } from "lucide-react";
import "../styles/portfolio-gallery.css";

const projects = [
  {
    id: 1,
    title: "Visual Identity",
    category: "Brand Identity",
    image: "https://www.cultreboat.com/Mailer/webp/1.webp",
    size: "medium",
  },
  {
    id: 2,
    title: "Creative Culture",
    category: "Art Direction",
    image: "https://www.cultreboat.com/Mailer/webp/4.webp",
    size: "short",
  },
  {
    id: 3,
    title: "The New Perspective",
    category: "Editorial Design",
    image: "https://www.cultreboat.com/Mailer/webp/7.webp",
    size: "tall",
  },
  {
    id: 4,
    title: "Objects & Stories",
    category: "Product Design",
    image: "https://www.cultreboat.com/Design/webp/print_2.webp",
    size: "tall",
  },
  {
    id: 5,
    title: "Beyond Ordinary",
    category: "Creative Direction",
    image: "https://www.cultreboat.com/Design/webp/Design-image1.webp",
    size: "medium",
  },
  {
    id: 6,
    title: "Visual Expressions",
    category: "Graphic Design",
    image: "https://www.cultreboat.com/Design/webp/img28.webp",
    size: "short",
  },
  {
    id: 7,
    title: "Modern Form",
    category: "Art Direction",
    image: "https://www.cultreboat.com/Design/webp/D_img1.webp",
    size: "short",
  },
  {
    id: 8,
    title: "Creative Spaces",
    category: "Visual Identity",
    image: "https://www.cultreboat.com/Mailer/webp/6.webp",
    size: "medium",
  },
  {
    id: 9,
    title: "Creative Spaces",
    category: "Visual Identity",
    image: "https://www.cultreboat.com/Mailer/webp/5.webp",
    size: "tall",
  },
];

function PortfolioGallery() {
  return (
    <section className="portfolio-section" id="selected-work">
      <div className="portfolio-header">
        <div>
          <span className="section-eyebrow portfolio-eyebrow">
            02 / SELECTED WORK
          </span>

          <h2 className="portfolio-heading">
            A LITTLE OF
            <span>
              WHAT WE CREATE<span>.</span>
            </span>
          </h2>
        </div>

        <p className="portfolio-intro">
          A collection of ideas, identities and visual stories crafted with
          curiosity and intention.
        </p>
      </div>

      <div className="portfolio-gallery">
        {projects.map((project) => (
          <article
            className={`portfolio-card ${project.size}`}
            key={project.id}
          >
            <img src={project.image} alt={project.title} loading="lazy" />

            <div className="portfolio-overlay">
              <div>
                <span>{project.category}</span>
                <h3>{project.title}</h3>
              </div>

              <div className="portfolio-card-arrow">
                <ArrowUpRight size={21} />
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="portfolio-bottom">
        <span>GOOD IDEAS DESERVE GREAT DESIGN.</span>
        <span>MORE TO COME ↗</span>
      </div>
    </section>
  );
}

export default PortfolioGallery;
