import { useState } from 'react'
import './Footer.css'

function Footer() {
  const [showInfo, setShowInfo] = useState(false)

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-left">
          <button 
            className="info-btn"
            onClick={() => setShowInfo(!showInfo)}
          >
            About
          </button>
          {showInfo && (
            <div className="info-modal">
              <div className="modal-content">
                <h3>About TypeMaster</h3>
                <p>TypeMaster is a minimalist typing practice tool designed to help you improve your typing speed and accuracy.</p>
                <h4>Keyboard Shortcuts</h4>
                <ul>
                  <li><kbd>Tab</kbd> + <kbd>Enter</kbd> - Restart test</li>
                  <li><kbd>Esc</kbd> - Reset test</li>
                </ul>
                <button 
                  className="close-btn"
                  onClick={() => setShowInfo(false)}
                >
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
        <div className="footer-center">
          <p>Practice your typing skills | Created with ❤️</p>
        </div>
        <div className="footer-right">
          <nav className="footer-nav">
            <a href="#privacy">Privacy</a>
            <a href="#contact">Contact</a>
            <a href="#support">Support</a>
          </nav>
        </div>
      </div>
    </footer>
  )
}

export default Footer