import { ArrowUpRight } from "lucide-react";
import "../styles/about-intro.css";

function AboutIntro() {
  return (
    <section className="about-intro-section">
      <div className="about-intro-container">
        <div className="about-intro-top">
          <span className="about-intro-eyebrow">01 / WHO WE ARE</span>

          <span className="about-intro-note">
            INDEPENDENT THINKERS.
            <br />
            CREATIVE DOERS.
          </span>
        </div>

        <div className="about-intro-content">
          <div className="about-intro-image">
            <img
              src="https://www.cultreboat.com/BTSimages/web/DSC02056.JPG.jpeg"
              alt="Creative studio workspace"
              loading="lazy"
            />

            <span className="about-image-caption">
              A SPACE FOR IDEAS TO GROW.
            </span>
          </div>

          <div className="about-intro-text">
            <h2>
              WE ARE A
              <br />
              CREATIVE STUDIO
              <br />
              <span>BUILT ON IDEAS.</span>
            </h2>

            <p className="about-intro-description">
              We bring strategy, creativity and design together to build
              meaningful brand experiences. From the first spark of an idea to
              the smallest visual detail, we believe good design should always
              have a purpose.
            </p>

            <a href="#our-studio" className="about-intro-link">
              GET TO KNOW US
              <span>
                <ArrowUpRight size={18} />
              </span>
            </a>
          </div>
        </div>

        <div className="about-intro-bottom">
          <span>CURIOUS BY NATURE.</span>
          <span>CREATIVE BY DESIGN.</span>
        </div>
      </div>
    </section>
  );
}

export default AboutIntro;
