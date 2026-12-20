
import { Link } from 'react-router-dom'
import {
  FaGithub,
  FaLinkedin,
  FaArrowRight,
  FaEnvelope
} from 'react-icons/fa'

function Home() {
  return (
    <main className="home-page">
      <div className="hero-content">

        <p className="eyebrow">WELCOME TO MY PORTFOLIO</p>

        <h1>
          Hello, I'm <span>Joshua Nzyoki.</span>
        </h1>

        <h2>Data Sciecist & Technology Enthusiast</h2>

        <p className="hero-description">
          I am passionate about technology, data science,
          software development, analysing data and solvig data driven solutions 
          and building innovative digital solutions
          that solve real-world problems.
        </p>

        <div className="hero-buttons">
          <Link to="/projects" className="primary-button">
            Explore My Projects <FaArrowRight />
          </Link>

          <Link to="/contact" className="secondary-button">
            Contact Me
          </Link>
        </div>

        <div className="social-links">
          <a href="https://github.com/" target="_blank" rel="noreferrer">
            <FaGithub />
          </a>

          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">
            <FaLinkedin />
          </a>

          <a href="mailto:your-email@example.com">
            <FaEnvelope />
          </a>
        </div>

      </div>
    </main>
  )
}

export default Home
