import { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

const Login = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    const credentials = { email, password }
    axios.post(`${import.meta.env.VITE_API_URL}/auth/login`, credentials)
    .then((response) => {
      alert('Login successful!')
      localStorage.setItem('token', response.data.token)
      navigate('/Car')
    })
    .catch((error) => {
      console.error('Login failed:', error)
    })
  }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            name="email"
            placeholder="email..."
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            name="password"
            placeholder="password..."
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  )
}

export default Login
