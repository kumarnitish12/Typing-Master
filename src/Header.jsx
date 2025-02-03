import { useState } from 'react'
import './Header.css'

function Header({ onChallenge }) {
  const [showMenu, setShowMenu] = useState(false)
  const [theme, setTheme] = useState('dark')

  const handleThemeChange = (newTheme) => {
    setTheme(newTheme)
    document.documentElement.setAttribute('data-theme', newTheme)
    setShowMenu(false)
  }

  return (
    <header className="header">
      <div className="header-left">
        <h1>TypeMaster</h1>
        <nav className="header-nav">
          <button onClick={() => setShowMenu(!showMenu)} className="menu-btn">
            Settings
          </button>
          {showMenu && (
            <div className="settings-menu">
              <div className="menu-section">
                <h3>Theme</h3>
                <div className="theme-options">
                  <button 
                    className={theme === 'dark' ? 'active' : ''} 
                    onClick={() => handleThemeChange('dark')}
                  >
                    Dark
                  </button>
                  <button 
                    className={theme === 'light' ? 'active' : ''} 
                    onClick={() => handleThemeChange('light')}
                  >
                    Light
                  </button>
                  <button 
                    className={theme === 'retro' ? 'active' : ''} 
                    onClick={() => handleThemeChange('retro')}
                  >
                    Retro
                  </button>
                </div>
              </div>
              <div className="menu-section">
                <h3>Language</h3>
                <select className="language-select">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                </select>
              </div>
            </div>
          )}
        </nav>
      </div>
      <div className="header-right">
        <button className="challenge-btn" onClick={onChallenge}>
          Challenge Friend
        </button>
        <a href="https://github.com/yourusername/typingame" target="_blank" rel="noopener noreferrer" className="github-link">
          <i className="fab fa-github"></i>
        </a>
      </div>
    </header>
  )
}

export default Header