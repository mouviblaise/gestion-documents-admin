import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import DemandeForm from './pages/DemandeForm';
import DemandeDetails from './pages/DemandeDetails';
import PrivateRoute from './components/PrivateRoute';
import DashboardLayout from './components/DashboardLayout';
import Users from './pages/Users';
import Profile from './pages/Profile';
import Settings from './pages/Settings'; 
import { Toaster } from 'react-hot-toast';
import Home from './pages/Home';
import Register from './pages/Register';


function App() {
  return (
    <BrowserRouter>
      <Toaster />
      <Routes>
        {/* Page d'accueil publique */}
        <Route path="/" element={<Home />} />

        {/* Routes publiques */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Routes protégées avec layout commun */}
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <DashboardLayout />
            </PrivateRoute>
          }
        >
          {/* Accueil / Dashboard */}
          <Route index element={<Dashboard />} />

          {/* Gestion des demandes */}
         
         
        </Route>
           <Route path="demandes/nouvelle" element={<DemandeForm />} />
            <Route path="demandes/edit/:id" element={<DemandeForm />} />
          <Route path="demandes/:id" element={<DemandeDetails />} />

          {/* Users (Admin uniquement) */}
          <Route path="users" element={<Users />} />

          {/* Profil */}
          <Route path="profile" element={<Profile />} />
        {/* Paramètres (protégés si tu veux aussi) */}
        <Route
          path="/settings"
          element={
            <PrivateRoute>
              <Settings />
            </PrivateRoute>
          }
        />

        {/* Redirection par défaut */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
  
export default App;