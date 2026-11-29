import { ArrowUpRight } from "lucide-react";
import "../styles/about-approach.css";

const stats = [
  { number: "10+", label: "YEARS OF CREATIVITY" },
  { number: "50+", label: "BRANDS SERVED" },
  { number: "100+", label: "IDEAS BROUGHT TO LIFE" },
];

const process = [
  {
    number: "01",
    title: "DECODE THE BRAND",
    description:
      "We understand the brand, its audience, challenges and ambitions before we start creating.",
  },
  {
    number: "02",
    title: "SHAPE THE IDENTITY",
    description:
      "We build a clear creative direction and develop an identity that makes the brand stand out.",
  },
  {
    number: "03",
    title: "CREATE ACROSS MEDIA",
    description:
      "We bring the identity to life through thoughtful design, digital experiences and communication.",
  },
  {
    number: "04",
    title: "AMPLIFY AND GROW",
    description:
      "We help brands connect with people and grow through consistent, meaningful experiences.",
  },
];

function AboutApproach() {
  return (
    <section className="about-approach-section">
      <div className="about-approach-container">
        <div className="about-stats">
          <div className="about-stats-heading">
            <span className="about-approach-eyebrow">03 / OUR IMPACT</span>

            <h2>
              SMALL STUDIO.
              <br />
              <span>BIG IDEAS.</span>
            </h2>
          </div>

          <div className="about-stats-grid">
            {stats.map((stat) => (
              <div className="about-stat-card" key={stat.label}>
                <h3>{stat.number}</h3>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="about-process" id="our-approach">
          <div className="about-process-heading">
            <span className="about-approach-eyebrow">04 / HOW WE WORK</span>

            <h2>
              FROM FIRST
              <br />
              THOUGHT TO
              <br />
              <span>REAL IMPACT.</span>
            </h2>

            <p>
              Great work doesn't happen by accident. It's built through
              curiosity, collaboration and a process that puts ideas first.
            </p>
          </div>

          <div className="about-process-list">
            {process.map((item) => (
              <div className="about-process-item" key={item.number}>
                <span className="process-number">{item.number}</span>

                <div className="process-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <span className="process-arrow">
                  <ArrowUpRight size={22} />
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Closing line */}
        <div className="about-approach-bottom">
          <span>THOUGHTFUL BY DESIGN.</span>
          <span>FEARLESS IN EXECUTION. ↗</span>
        </div>
      </div>
    </section>
  );
}

export default AboutApproach;
