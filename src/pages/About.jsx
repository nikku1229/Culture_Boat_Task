import AboutIntro from "../components/AboutIntro";
import AboutStudio from "../components/AboutStudio";
import AboutApproach from "../components/AboutApproach";
import "../styles/about.css";

function About() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <div className="about-hero-top">
          <span>INDEPENDENT CREATIVE STUDIO</span>
          <span>WHO WE ARE / 01</span>
        </div>

        <div className="about-hero-content">
          <h1>
            EVERYBODY
            <br />
            LOVES A GOOD
            <br />
            <span>STORY.</span>
          </h1>

          <div className="about-hero-description">
            <span className="about-description-line"></span>

            <p>
              And we love to build them. We're a creative studio that
              specializes in brand strategy and digital creation, who enjoy a
              close working relationship with each of our clients and engaging
              in meaningful digital experiences.
            </p>
          </div>
        </div>

        <div className="about-hero-bottom">
          <span>STRATEGY / CREATIVITY / CULTURE</span>

          <a href="#our-studio">
            DISCOVER OUR STORY
            <span>↓</span>
          </a>
        </div>
      </section>
      <AboutIntro />
      <AboutStudio />
      <AboutApproach />
    </main>
  );
}

export default About;
