import Link from "next/link";
import "../styles/hero.css";

export default function Hero() {
  return (
    <section
      className="hero hero-section"
      aria-label="Hero Section"
    >
      {/* Background Overlay */}
      <div className="hero-overlay" />

      <div className="hero-container">
        {/* LEFT SIDE */}
        <div className="hero-content">
          {/* Badge */}
          <div
            className="hero-badge"
            style={{
              color: "var(--text)",
              background: "var(--card)",
              border: "1px solid var(--border)",
              opacity: 0.95,
            }}
          >
            Global Business • Leadership • Innovation
          </div>

          {/* Main Heading */}
          <h1 className="hero-title">
            <span className="hero-subline">
              The Future Belongs to
            </span>

            <span className="hero-brand-text">
              Visionary Leaders
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="hero-subtitle"
            style={{
              color: "var(--muted)",
            }}
          >
            Discover exclusive stories, startup journeys,
            leadership insights, technology revolutions,
            business intelligence, and the next generation
            of global changemakers.
          </p>

          {/* CTA Buttons */}
          <div className="hero-actions">
            <Link
              href="/articles"
              className="hero-btn primary"
              aria-label="Explore Articles"
            >
              Explore Articles
            </Link>

            <Link
              href="/magazines"
              className="hero-btn secondary"
              aria-label="Read Magazines"
            >
              Read Magazines
            </Link>
          </div>

          {/* Stats */}
          <div className="hero-stats">
            {[
              {
                count: "500+",
                label: "Published Articles",
              },
              {
                count: "50+",
                label: "Global Leaders Featured",
              },
              {
                count: "20+",
                label: "Industries Covered",
              },
            ].map((stat, index) => (
              <div
                key={index}
                className="stat-box"
                style={{
                  background: "var(--card)",
                  border: "1px solid var(--border)",
                }}
              >
                <h3
                  style={{
                    color: "var(--text)",
                  }}
                >
                  {stat.count}
                </h3>

                <p
                  style={{
                    color: "var(--muted)",
                  }}
                >
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="hero-visual">
          {[
            {
              label: "Latest Edition",
              title: "Global Business 2026",
              desc: "Exclusive insights from world leaders.",
            },
            {
              label: "Featured Story",
              title: "AI & Leadership Revolution",
              desc: "How artificial intelligence is reshaping leadership.",
            },
            {
              label: "Trending",
              title: "Top CEOs to Watch",
              desc: "The most influential business minds this year.",
            },
          ].map((card, index) => (
            <div
              key={index}
              className={`hero-card hero-card-${index + 1}`}
              style={{
                background: "var(--card)",
                border: "1px solid var(--border)",
                color: "var(--text)",
              }}
            >
              <span
                style={{
                  color: "var(--primary)",
                }}
              >
                {card.label}
              </span>

              <h3>{card.title}</h3>

              <p
                style={{
                  color: "var(--muted)",
                }}
              >
                {card.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}