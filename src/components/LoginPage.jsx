import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
import axios from 'axios'
import './LoginPage.css'

const LoginPage = () => {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [errorMsg, setErrorMsg] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    setErrorMsg('')

    try {
      const response = await axios.post('/login', {
        username,
        password,
      })

      if (response.status === 200) {
        const { jwt_token } = response.data
        Cookies.set('jwt_token', jwt_token, { expires: 30 })
        navigate('/')
      }
    } catch (error) {
      if (error.response && error.response.data) {
        setErrorMsg(error.response.data.error_msg)
      } else {
        setErrorMsg('An error occurred. Please try again.')
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="login-container">
      <div className="login-content">
        <img
          src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect fill='%235e7eff' width='100' height='100' rx='10'/%3E%3Ctext x='50' y='65' font-size='40' font-weight='bold' fill='white' text-anchor='middle'%3EBH%3C/text%3E%3C/svg%3E"
          alt="login website logo"
          className="login-logo"
        />
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              placeholder="Enter username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="form-input"
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="form-input"
            />
          </div>
          {errorMsg && <p className="error-message">{errorMsg}</p>}
          <button type="submit" className="login-button" disabled={isLoading}>
            {isLoading ? 'Logging In...' : 'Login'}
          </button>
        </form>
      </div>
      <img
        src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Crect fill='%235e7eff' width='200' height='200'/%3E%3Ctext x='100' y='120' font-size='60' font-weight='bold' fill='white' text-anchor='middle'%3EBook Hub%3C/text%3E%3C/svg%3E"
        alt="website login"
        className="login-image"
      />
    </div>
  )
}

export default LoginPage
