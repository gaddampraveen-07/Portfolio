import { NavLink } from 'react-router-dom'
import './Header.css'

const RESUME_URL = '/Praveen_Resume.pdf'

const Header = () => {
    const handleResumeClick = () => {
        window.open(RESUME_URL, '_blank', 'noopener,noreferrer')
    }

    return (
        <nav>
            <div className="nav-cont">

                <NavLink className="nav-head1" to="/">
                    <p>Praveen</p>
                </NavLink>

                <ul className="list">
                    <li>
                        <NavLink to="/" end className={({ isActive }) => isActive ? 'nav-head active' : 'nav-head'}>
                            Home
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/About" className={({ isActive }) => isActive ? 'nav-head active' : 'nav-head'}>
                            About
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Skills" className={({ isActive }) => isActive ? 'nav-head active' : 'nav-head'}>
                            Skills
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Projects" className={({ isActive }) => isActive ? 'nav-head active' : 'nav-head'}>
                            Projects
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Education" className={({ isActive }) => isActive ? 'nav-head active' : 'nav-head'}>
                            Education
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Certifications" className={({ isActive }) => isActive ? 'nav-head active' : 'nav-head'}>
                            Certifications
                        </NavLink>
                    </li>

                    <li>
                        <NavLink to="/Contact" className={({ isActive }) => isActive ? 'nav-head active' : 'nav-head'}>
                            Contact
                        </NavLink>
                    </li>

                    <li>
                        <button type="button" className="resume-btn" onClick={handleResumeClick}>
                            Resume
                        </button>
                    </li>
                </ul>
            </div>
        </nav>
    )
}

export default Header
