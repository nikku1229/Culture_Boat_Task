import { ArrowUpRight, ArrowUp } from "lucide-react";
import { Link } from "react-router-dom";
import "../styles/footer.css";

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <Link to="/design" className="footer-logo">
            CULTRE
            <span>BOAT.</span>
          </Link>

          <p className="footer-tagline">
            CREATING WHAT'S NEXT.
            <br />
            TOGETHER.
          </p>
        </div>

        <div className="footer-main">
          <div className="footer-column footer-contact">
            <span className="footer-label">GET IN TOUCH</span>

            <a href="mailto:hello@cultreboat.com">
              hello@cultreboat.com
              <ArrowUpRight size={17} />
            </a>

            <p>
              Have a project or just want to say hello? We'd love to hear from
              you.
            </p>
          </div>

          <div className="footer-column">
            <span className="footer-label">EXPLORE</span>

            <Link to="/design">Design</Link>
            <Link to="/about-us">About Us</Link>
          </div>

          <div className="footer-column">
            <span className="footer-label">FOLLOW US</span>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer"
            >
              Instagram <ArrowUpRight size={15} />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn <ArrowUpRight size={15} />
            </a>

            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noreferrer"
            >
              Facebook <ArrowUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} CULTRE BOAT. ALL RIGHTS RESERVED.
          </span>

          <span>INDEPENDENTLY CREATIVE.</span>

          <button
            className="back-to-top"
            onClick={scrollToTop}
            aria-label="Back to top"
          >
            BACK TO TOP
            <ArrowUp size={16} />
          </button>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
