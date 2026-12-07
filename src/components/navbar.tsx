import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="logo">Susan Ohio Foundation (SOF)</div>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/trustees">Board of Trustees</Link></li>
          <li><Link to="/programs">Programs</Link></li>
          <li><Link to="/audience">Target Audience</Link></li>
          <li><Link to="/staff">Staff</Link></li>
        </ul>
      </div>
    </nav>
  )
}