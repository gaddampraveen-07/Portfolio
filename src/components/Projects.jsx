import Header from './Header'
import './Projects.css'

const projects = [
    {
        id: 1,
        title: "Resume Ranker",
        description: "An AI-Powered application that analyzes resumes and ranks candidates based on job description and requirements.",
        technologies: ["React.js", "Node.js", "Express.js", "Mongo DB", "NLP & Python"],
        image: "/images/project-resume-ranker.svg",
        github: "https://github.com/gaddampraveen-07/ResumeRanker",
        demo: "https://resume-ranker-smoky.vercel.app/login",
    },
    {
        id: 2,
        title: "Learn Hub",
        description:
            "A responsive online learning platform with course browsing, enrollment, lesson navigation, progress tracking, quizzes, and bookmarks.",
        technologies: ["React.js", "Tailwind CSS", "React Router", "Context API"],
        image: "/images/project-learn-hub.svg",
        github: "https://github.com/gaddampraveen-07/LearnHub",
        demo: "https://learn-hub-drab.vercel.app/",
    },
    {
        id: 3,
        title: "Aqua-Share",
        description:
            "A full-stack smart water resource management app for monitoring consumption, shortage prediction, intelligent tanker allocation, and role-based dashboards.",
        technologies: ["React.js", "Java", "Spring Boot", "MySQL"],
        image: "/images/project-aqua-share.svg",
        github: "https://github.com/gaddampraveen-07/AquaShare",
        demo: "https://aqua-share.vercel.app/",
    },
    {
        id: 4,
        title: "Music Website",
        description:
            "A responsive music streaming website with a user-friendly and interactive interface.",
        technologies: ["HTML", "CSS", "JavaScript"],
        image: "/images/project-music-website.svg",
        github: "https://github.com/gaddampraveen-07/Music-Website",
        demo: "https://music-website-pi-lovat.vercel.app/",
    },
]

const Projects = () => {
    return (
        <div className='projects-page'>
            <Header />
            <main className='projects-main'>
                <section className='project-container'>
                    <div className='project-heading-cont'>
                        <div className='project-heading-display'>
                            <h1 className='project-h1'>My Projects</h1>
                            <p>Here are some of the projects I've worked on. Each project solves a real-world problem and showcases my skills.</p>
                        </div>
                        <div className='img-cont'>
                            <img className='project-img'
                                src="https://res.cloudinary.com/diucg1lso/image/upload/f_auto/q_auto/Pastel_Developer_Stack_Illustration_uxp9ld.png"
                                alt="Projects illustration"
                            />
                        </div>
                    </div>
                </section>

                <section className='projects-grid'>
                    {projects.map((project) => (
                        <article className="project-card" key={project.id}>
                            <div className="project-image">
                                {project.image ? (
                                    <img src={project.image} alt={project.title} />
                                ) : (
                                    <div className="project-placeholder">
                                        <span>&lt;/&gt;</span>
                                        <h3>{project.title}</h3>
                                        <p>Project Preview</p>
                                    </div>
                                )}
                            </div>
                            <div className='project-content'>
                                <h2>{project.title}</h2>
                                <p>{project.description}</p>
                                <div className='technology-list'>
                                    {project.technologies.map((technology) => (
                                        <span className='technology-tag' key={technology}>{technology}</span>
                                    ))}
                                </div>
                                <div className='project-actions'>
                                    <a className='project-btn code-btn' href={project.github} target='_blank' rel='noreferrer'>View Code</a>
                                    <a className='project-btn demo-btn' href={project.demo} target='_blank' rel='noreferrer'>Live Demo</a>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
            </main>
        </div>
    )

}
export default Projects
