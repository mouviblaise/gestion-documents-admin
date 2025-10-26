import { Link, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { FaUserCircle, FaSignInAlt, FaUserPlus, FaFileAlt, FaCog, FaSignOutAlt, FaTachometerAlt } from 'react-icons/fa';

function PublicNavbar() {
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  useEffect(() => {
    const checkToken = () => setToken(localStorage.getItem('token'));
    window.addEventListener('storage', checkToken);
    return () => window.removeEventListener('storage', checkToken);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center fw-bold text-primary" to="/">
          <img
            src="src/assets/file_0000000027546246ac2f67c3a38b85f7.png"
            alt="logo"
            className="me-2 rounded-circle"
            style={{ width: '80px', height: '80px', objectFit: 'cover' }}
          />
          <span><FaFileAlt className="me-1" /> DocManager</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            {token ? (
              <>
                <li className="nav-item">
                  <Link className="nav-link" to="/dashboard">
                    <FaTachometerAlt className="me-1" /> Dashboard
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/demandes/nouvelle">
                    <FaFileAlt className="me-1" /> Nouvelle demande
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    <FaUserCircle className="me-1" /> Profil
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/settings">
                    <FaCog className="me-1" /> Paramètres
                  </Link>
                </li>
                <li className="nav-item">
                  <button className="nav-link btn btn-link text-danger" onClick={handleLogout}>
                    <FaSignOutAlt className="me-1" /> Déconnexion
                  </button>
                </li>
              </>
            ) : (
              <>
                
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default PublicNavbar;
