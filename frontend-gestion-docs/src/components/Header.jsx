import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Header() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-bottom shadow-sm py-2 px-4 d-flex justify-content-between align-items-center">
      <h5 className="mb-0 fw-bold text-primary">DocManager</h5>

      <div className="dropdown">
        <button
          className="btn btn-outline-secondary dropdown-toggle d-flex align-items-center"
          type="button"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <i className="bi bi-person-circle fs-5 me-2"></i>
          {user?.nom || user?.role}
        </button>
        <ul className="dropdown-menu dropdown-menu-end shadow-sm">
          <li>
            <button className="dropdown-item" onClick={() => navigate('/profile')}>
              <i className="bi bi-person me-2"></i> Profil
            </button>
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li>
            <button className="dropdown-item text-danger" onClick={handleLogout}>
              <i className="bi bi-box-arrow-right me-2"></i> Déconnexion
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Header;
