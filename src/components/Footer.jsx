
import { NavLink } from 'react-router-dom'
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaMapMarkerAlt,
} from 'react-icons/fa'

function Footer() {
  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <footer className="footer">
      <div className="footer-content">

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>

          <ul className="footer-links">
            {links.map((link) => (
              <li key={link.path}>
                <NavLink to={link.path}>
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Information */}
        <div className="footer-section">
          <h3>Get in Touch</h3>

          <div className="footer-contact">
            <p>
              <FaEnvelope />
              <a href="mailto:yourname@example.com">
                yourname@example.com
              </a>
            </p>

            <p>
              <FaMapMarkerAlt />
              <span>Kenya</span>
            </p>
          </div>
        </div>

        {/* Social Media */}
        <div className="footer-section">
          <h3>Connect With Me</h3>

          <div className="footer-socials">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:yourname@example.com"
              aria-label="Send an email"
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Your Name.
          All rights reserved.
        </p>
      </div>
    </footer>
  )
}

export default Footer
