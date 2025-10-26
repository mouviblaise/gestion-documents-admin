import { NavLink, useNavigate } from 'react-router-dom'; 
import { useAuth } from '../contexts/AuthContext';
import { Button } from 'react-bootstrap';
import { FaHome, FaPlus, FaUsers, FaCog, FaUser, FaSignOutAlt, FaChartBar } from 'react-icons/fa';

function Sidebar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };
const isAdmin = user?.role === 'admin';
  const linkClass = ({ isActive }) =>
    `nav-link d-flex align-items-center gap-2 px-3 py-2 rounded text-white ${
      isActive ? 'bg-primary' : 'text-white'
    }`;

  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: '250px',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        overflowY: 'auto',
      }}
    >
       <h4 className="text-center mb-4">
      {isAdmin ? '🎓 Portail Admin' : '🏠 Mon Portail'}
    </h4>
      <nav className="nav flex-column gap-2">
        <NavLink to="/dashboard" className={linkClass}>
          <FaHome />
          Tableau de bord
        </NavLink>

        <NavLink to="/demandes/nouvelle" className={linkClass}>
          <FaPlus />
          Nouvelle demande
        </NavLink>

      

        {/* Affiche seulement si user.role === 'admin' */}
        {user?.role === 'admin' && (
          <NavLink to="/users" className={linkClass}>
            <FaUsers />
            Utilisateurs
          </NavLink>
        )}

        <NavLink to="/settings" className={linkClass}>
          <FaCog />
          Paramètres
        </NavLink>

        <NavLink to="/profile" className={linkClass}>
          <FaUser />
          Profil
        </NavLink>

        <Button
          variant="outline-light"
          onClick={handleLogout}
          className="mt-4 d-flex align-items-center gap-2 justify-content-center"
          style={{ width: '100%' }}
        >
          <FaSignOutAlt />
          Déconnexion
        </Button>
      </nav>
    </div>
  );
}

export default Sidebar;
