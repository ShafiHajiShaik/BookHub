import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import './HeaderComponent.css'

const HeaderComponent = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    Cookies.remove('jwt_token')
    navigate('/login')
  }

  return (
    <header className="header">
      <div className="header-container">
        <button
          className="logo-button"
          onClick={() => navigate('/')}
          aria-label="Go to home"
        >
          <img
            src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%235e7eff' width='100' height='100' rx='10'/%3E%3Ctext x='50' y='65' font-size='40' font-weight='bold' fill='white' text-anchor='middle'%3EBH%3C/text%3E%3C/svg%3E"
            alt="website logo"
            className="header-logo"
          />
        </button>
        <nav className="nav-links">
          <button
            className="nav-link"
            onClick={() => navigate('/')}
            aria-label="Go to home"
          >
            Home
          </button>
          <button
            className="nav-link"
            onClick={() => navigate('/shelf')}
            aria-label="Go to bookshelves"
          >
            Bookshelves
          </button>
        </nav>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
    </header>
  )
}

export default HeaderComponent
