import { useNavigate } from 'react-router-dom'
import './PageNotFoundComponent.css'

const PageNotFoundComponent = () => {
  const navigate = useNavigate()

  return (
    <div className="not-found-container">
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%23374151' width='200' height='200' rx='10'/%3E%3Ctext x='100' y='100' font-size='80' font-weight='bold' fill='white' text-anchor='middle' dominant-baseline='middle'%3E404%3C/text%3E%3C/svg%3E"
        alt="not found"
        className="not-found-image"
      />
      <h1 className="not-found-title">Page Not Found</h1>
      <p className="not-found-text">Sorry, the page you are looking for does not exist.</p>
      <button
        className="back-to-home-button"
        onClick={() => navigate('/login')}
      >
        Go Back to Login
      </button>
    </div>
  )
}

export default PageNotFoundComponent
