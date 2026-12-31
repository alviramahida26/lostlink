import { Link } from 'react-router-dom'
import './Navbar.css'
function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">
        LostLink
      </Link>

      <div className="navbar-links">
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/register">Register</Link>
      </div>
    </nav>
  )
}

export default Navbar