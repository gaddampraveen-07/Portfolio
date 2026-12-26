import Header from "./Header";
import "./Certifications.css";

const certifications = [
  {
    id: 1,
    title: "Infosys Springboard",
    course: "Frontend Development",
    date: "Jun 2025",
    description:
      "Completed the required Frontend Development course covering HTML, CSS, JavaScript, and React.js.",
    issuer: "Infosys",
    logo: "",
    certificate: "https://verify.onwingspan.com/",
  },
  {
    id: 2,
    title: "Board Infinity",
    course: "Frontend Java Full Stack Development",
    date: "2025",
    description:
      "Completed the required Java Full Stack courses covering frontend and backend technologies.",
    issuer: "Infosys",
    logo: "",
    certificate:
      "https://www.coursera.org/account/accomplishments/verify/0G92WDF8SGFZ?utm_source=link&utm_medium=certificate&utm_content=cert_image&utm_campaign=sharing_cta&utm_product=course",
  },
  {
    id: 3,
    title: "Infosys Springboard",
    course: "Full Stack Development",
    date: "2025",
    description:
      "Learned full-stack development concepts and practiced building web applications.",
    issuer: "Infosys",
    logo: "",
    certificate: "https://verify.onwingspan.com/",
  },
  {
    id: 4,
    title: "Cognitive Class IBM",
    course: "SQL and Relational Databases",
    date: "Feb 2026",
    description:
      "Completed an introductory course covering SQL queries and relational database concepts.",
    issuer: "IBM",
    logo: "",
    certificate:
      "https://courses.cognitiveclass.ai/certificates/1f8a8291919f4e65875509a72bff2195",
  },
];

const Certifications = () => {
  return (
    <div className="certifications-page">
      <Header />

      <main className="certifications-main">
        <section className="certifications-hero">
          <div className="certifications-intro">
            <span className="certifications-badge">
              Certifications
            </span>

            <h1 className="certification-header">My Certifications</h1>

            <p>
              Here are the certifications and courses I have completed
              to enhance my skills and knowledge in different technologies.
            </p>
          </div>

          <div className="certifications-illustration">
            <img
              src="/images/certifications-illustration.svg"
              alt="Certificate and award"
            />
          </div>
        </section>

        <section className="certifications-grid">
          {certifications.map((certification) => (
            <article
              className="certification-card"
              key={certification.id}
            >
              <div className="certification-details">
                <div className="certification-logo">
                  {certification.logo ? (
                    <img
                      src={certification.logo}
                      alt={certification.issuer}
                    />
                  ) : (
                    <span>{certification.issuer}</span>
                  )}
                </div>

                <div className="certification-info">
                  <h2>{certification.title}</h2>
                  <h3>{certification.course}</h3>
                  <p>{certification.description}</p>

                  <div className="certification-date">
                    <span>▦</span>
                    {certification.date}
                  </div>
                </div>
              </div>

              <div className="certification-actions">
                <a
                  className="certificate-button"
                  href={certification.certificate}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Certificate <span>↗</span>
                </a>

                <span className="certificate-label">
                  {certification.issuer}
                </span>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
};

export default Certifications;
