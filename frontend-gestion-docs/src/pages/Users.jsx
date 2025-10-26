import { useEffect, useState } from 'react';
import axios from '../services/api';
import { Table, Spinner, Card } from 'react-bootstrap';
import toast from 'react-hot-toast';
import { FaUserShield, FaUser } from 'react-icons/fa';

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get('/users', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUsers(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement des utilisateurs', error);
        toast.error('Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const getRoleBadge = (role) => {
    switch (role) {
      case 'admin':
        return (
          <span className="badge bg-danger d-flex align-items-center gap-1">
            <FaUserShield /> Admin
          </span>
        );
      case 'demandeur':
      default:
        return (
          <span className="badge bg-secondary d-flex align-items-center gap-1">
            <FaUser /> Demandeur
          </span>
        );
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">👥 Liste des Utilisateurs</h2>

      {loading ? (
        <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
          <Spinner animation="border" variant="primary" />
        </div>
      ) : (
        <Card className="shadow-sm">
          <Card.Body>
            <Table striped bordered hover responsive className="mb-0">
              <thead className="table-dark">
                <tr>
                  <th>#</th>
                  <th>Nom</th>
                  <th>Prénom</th>
                  <th>Email</th>
                  <th>Lieu de naissance</th>
                  <th>Date de naissance</th>
                  <th>Téléphone</th>
                  <th>Adresse</th>
                  <th>Rôle</th>
                  <th>Créé le</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user.id}>
                    <td>{index + 1}</td>
                    <td>{user.nom}</td>
                    <td>{user.prenom}</td>
                    <td>{user.email}</td>
                    <td>{user.lieu_naissance}</td>
                    <td>{user.date_naissance}</td>
                    <td>{user.telephone}</td>
                    <td>{user.adresse}</td>
                    <td>{getRoleBadge(user.role)}</td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}
    </div>
  );
}

export default Users;
