import Header from "./Header";
import "./Education.css";

const Education = () => {
  return (
    <div className="education-page">
      <Header />

      <main className="education-main">
        <section className="education-hero">
          <div className="education-hero-text">
            <span className="education-badge"> Education</span>
            <h1 className="e-header">My Education</h1>
            <p>
              My academic background and key details that have
              shaped my technical skills and knowledge.
            </p>
          </div>

          <div className="education-illustration">
            <img src="/images/education-illustration.svg" alt="Graduation cap" />
          </div>
        </section>

        <section className="education-timeline">
          <article className="education-card">
            <div className="education-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>

            <div className="education-details">
              <span className="education-year">2022 - 2026</span>
              <h2>Bachelor of Technology (B.Tech)</h2>
              <p>Malla Reddy Institute of Technology and Science</p>
              <p>Computer Science and Engineering</p>

              <div className="education-meta">
                <span>CGPA: 7.4</span>
                <span>Location: Hyderabad, Telangana</span>
              </div>
            </div>
          </article>

          <article className="education-card">
            <div className="education-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </div>
            <div className="education-details">
              <span className="education-year">2020 - 2022</span>
              <h2>Intermediate (Class 12)</h2>
              <p>Alphores Junior College</p>
              <p>MPC</p>

              <div className="education-meta">
                <span>Percentage: 91%</span>
                <span>Location: Karimnagar, Telangana</span>
              </div>
            </div>
          </article>

          <article className="education-card">
            <div className="education-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21h18" />
                <path d="M5 21V7l8-4v18" />
                <path d="M19 21V11l-6-4" />
              </svg>
            </div>
            <div className="education-details">
              <span className="education-year">2019 - 2020</span>
              <h2>Secondary School (Class 10)</h2>
              <p>Alphores High School</p>
              <p>SSC</p>

              <div className="education-meta">
                <span>CGPA: 10.0</span>
                <span>Location: Sulthanabad, Telangana</span>
              </div>
            </div>
          </article>
        </section>

        <section className="education-bottom">
          <div className="education-info-card">
            <h2>Academic Highlights</h2>

            <div className="highlight-grid">
              <div className="highlight-item">
                <div>
                  <h3>CGPA</h3>
                  <p>7.4 / 10</p>
                </div>
              </div>

              <div className="highlight-item">
                <div>
                  <h3>Technical Skills</h3>
                  <p>Java, React, SQL</p>
                </div>
              </div>

              <div className="highlight-item">
                <div>
                  <h3>Academic Journey</h3>
                  <p>Consistent learning</p>
                </div>
              </div>

              <div className="highlight-item">
                <div>
                  <h3>Graduation</h3>
                  <p>B.Tech, 2026</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Education;
