import { FaGoogle, FaTwitter, FaInstagram, FaYoutube } from 'react-icons/fa'
import './FooterComponent.css'

const FooterComponent = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <p className="footer-text">© 2026 Shafi haji Shaik Book Hub. All rights reserved.</p>
        <div className="social-icons">
          <button className="social-icon" aria-label="Google">
            <FaGoogle />
          </button>
          <button className="social-icon" aria-label="Twitter">
            <FaTwitter />
          </button>
          <button className="social-icon" aria-label="Instagram">
            <FaInstagram />
          </button>
          <button className="social-icon" aria-label="Youtube">
            <FaYoutube />
          </button>
        </div>
      </div>
    </footer>
  )
}

export default FooterComponent
