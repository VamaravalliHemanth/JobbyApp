// NotFound.js
import {Link} from 'react-router-dom'
import './index.css'

const NotFound = () => (
  <div className="not-found-container bg-black min-vh-100 d-flex flex-column justify-content-center align-items-center text-center p-4">
    <img
      src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
      alt="not found"
      className="img-fluid mb-4"
    />
    <h1 className="text-white mb-3">Page Not Found</h1>
    <p className="text-secondary mb-4">
      We are sorry, the page you requested could not be found
    </p>
    <Link to="/" className="btn btn-outline-light">
      Go to Home
    </Link>
  </div>
)

export default NotFound
