import { ArrowUpRight } from "lucide-react";
import "../styles/cta.css";

function CTA() {
  return (
    <section className="cta-section">
      <div className="cta-container">
        <span className="cta-eyebrow">HAVE A PROJECT IN MIND?</span>

        <h2 className="cta-heading">
          LET'S MAKE
          <br />
          SOMETHING
          <br />
          <span>MATTER.</span>
        </h2>

        <div className="cta-bottom">
          <p>Got an idea? Let's turn it into something people remember.</p>

          <a href="mailto:hello@cultreboat.com" className="cta-button">
            LET'S TALK
            <span className="cta-arrow">
              <ArrowUpRight size={22} />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}

export default CTA;
