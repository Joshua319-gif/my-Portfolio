
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { FaSun, FaMoon, FaBars, FaTimes } from 'react-icons/fa'

function Navbar({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Skills', path: '/skills' },
    { name: 'Projects', path: '/projects' },
    { name: 'Education', path: '/education' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <nav className="navbar">
      <NavLink to="/" className="brand" onClick={() => setMenuOpen(false)}>
        <img src="/photo.jpg" alt="Profile" className="profile-image" />
        <span>Joshua Nzyoki</span>
      </NavLink>

      <div className={`nav-links ${menuOpen ? 'show-menu' : ''}`}>
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active-link' : ''}`
            }
            onClick={() => setMenuOpen(false)}
          >
            {link.name}
          </NavLink>
        ))}
      </div>

      <div className="nav-actions">
        <button
          onClick={toggleTheme}
          className="theme-button"
          aria-label="Toggle colour theme"
          title="Toggle theme"
        >
          {theme === 'dark' ? <FaSun /> : <FaMoon />}
        </button>

        <button
          className="menu-button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>
    </nav>
  )
}

export default Navbar
