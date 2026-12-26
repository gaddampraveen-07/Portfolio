import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Education from './components/Education'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import ThemeSwitcher from './components/ThemeSwitcher'

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/About' element={<About />} />
      <Route path='/Skills' element={<Skills />} />
      <Route path='/Projects' element={<Projects />} />
      <Route path='/Education' element={<Education />} />
      <Route path='/Certifications' element={<Certifications />} />
      <Route path='/Contact' element={<Contact />} />
    </Routes>
    <ThemeSwitcher />
  </BrowserRouter>
)

export default App
