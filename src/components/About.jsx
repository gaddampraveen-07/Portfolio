import Header from './Header'
import './About.css'
const About = () => {
    return (
        <div className="about-container">
            <Header />
            <main className="about-main">
                <div className="about-visual">
                    <img src="/images/about-illustration.svg" alt="Developer workspace illustration" />
                </div>
                <div className="about-content">
                    <h1>About Me</h1>
                    <p className='p'>
                        I'm a passionate engineering graduate with a strong interest in technology, problem-solving, and building meaningful digital experiences. I enjoy exploring new technologies, developing creative solutions, and continuously improving my technical skills.
                    </p>
                    <p className='p'>I'm always eager to learn, take on new challenges, and apply my knowledge to real-world projects. I believe in continuous growth, adaptability, and turning ideas into practical solutions.
                    </p>
                    <p className='p'>
                        Currently, I'm looking for opportunities where I can contribute my skills, gain industry experience, collaborate with talented people, and grow as a professional.
                    </p>
                </div>
            </main>
        </div>
    )
}
export default About
