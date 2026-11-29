import "../styles/about-studio.css";

function AboutStudio() {
  return (
    <section className="about-studio-section" id="our-studio">
      <div className="about-studio-container">
        <div className="about-studio-header">
          <span className="about-studio-eyebrow">02 / OUR STUDIO</span>

          <h2>
            GOOD THINGS
            <br />
            HAPPEN WHEN
            <br />
            <span>WE CREATE.</span>
          </h2>

          <p>
            A little glimpse into the space, people and creative energy behind
            everything we do.
          </p>
        </div>

        <div className="about-studio-gallery">
          <div className="studio-image studio-image-one">
            <img
              src="https://www.cultreboat.com/Design/webp/Design-image3-1.webp"
              alt="Creative studio workspace"
              loading="lazy"
            />
            <span>01 — THE SPACE</span>
          </div>

          <div className="studio-image studio-image-two">
            <img
              src="https://www.cultreboat.com/BTSimages/web/lizpaul-dsc06414.jpg"
              alt="Creative team collaborating"
              loading="lazy"
            />
            <span>02 — THE PEOPLE</span>
          </div>

          <div className="studio-image studio-image-three">
            <img
              src="https://www.cultreboat.com/BTSimages/web/dsc00729.jpg"
              alt="Creative process and working desk"
              loading="lazy"
            />
            <span>03 — THE PROCESS</span>
          </div>
        </div>

        <div className="about-studio-bottom">
          <span>IDEAS START HERE.</span>
          <span>AND THEN THEY GO EVERYWHERE ↗</span>
        </div>
      </div>
    </section>
  );
}

export default AboutStudio;
