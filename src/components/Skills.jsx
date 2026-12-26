import Header from './Header'
import './Skills.css'
const Skills = () => {
    return (
        <div className='skills-page'>
            <Header />
            <div className="skills-hero">

                <div className="skills-content">
                    <h1>
                        Technologies
                        <br />
                        <span>I Work With</span>
                    </h1>

                    <p>
                        Here are the technologies and tools I work with
                        to build modern web applications.
                    </p>
                </div>
                <div className="skills-image">
                    <img
                        src="https://res.cloudinary.com/diucg1lso/image/upload/f_auto/q_auto/Pastel_Developer_Stack_Illustration_uxp9ld.png"
                        alt="Skills"
                    />
                </div>
            </div>
            <div className="skills-list">
                <div className='skill-row'>
                    <h2>Frontend</h2>
                    <ul>
                        <li> <img
                            src="https://cdn.simpleicons.org/html5/E34F26"
                            alt="html"
                        /><span>HTML</span></li>
                        <li> <img
                            src="https://cdn.simpleicons.org/css/1572B6"
                            alt="css"
                        /><span>CSS</span></li>
                        <li> <img
                            src="https://cdn.simpleicons.org/javascript/F7DF1E"
                            alt="javascript"
                        /><span>JavaScript</span></li>
                        <li> <img
                            src="https://cdn.simpleicons.org/react/61DAFB"
                            alt="react js"
                        /><span>React js</span></li>
                        <li> <img
                            src="https://cdn.simpleicons.org/tailwindcss/06B6D4"
                            alt="tailwind"
                        /><span>Tailwind CSS</span> </li>
                    </ul>
                </div>
                <div className='skill-row'>
                    <h2>Backend</h2>
                    <ul>

                        <li>
                            <img
                                src="/images/java.svg"
                                alt="Java"
                            />
                            <span>Java</span>

                        </li>
                        <li>
                            <img
                                src="/images/springboot.svg"
                                alt="Spring Boot"
                            />
                            <span>Spring Boot</span>
                        </li>
                        <li>
                            <img
                                src="/images/spring.svg"
                                alt="Spring"
                            />
                            <span>Spring</span>
                        </li>
                    </ul>
                </div>
                <div className='skill-row'>
                    <h2>Database</h2>
                    <ul>
                        <li> <img
                            src="https://cdn.simpleicons.org/mysql/4479A1"
                            alt="mysql"
                        /><span>MYSQL</span></li>
                    </ul>
                </div>
                <div className='skill-row'>
                    <h2>Tools & Others</h2>
                    <ul>
                        <li> <img
                            src="/images/vscode.svg"
                            alt="Visual Studio Code"
                        /><span>VS Code</span> </li>
                        <li>
                            <img
                                src="https://cdn.simpleicons.org/github/181717"
                                alt="github"
                            />
                            <span>Github</span>
                        </li>

                        <li>
                            <img
                                src="https://cdn.simpleicons.org/git/F05032"
                                alt="git"
                            />
                            <span>Git</span>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}
export default Skills
