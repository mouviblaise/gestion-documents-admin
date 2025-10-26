import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import PublicNavbar from '../components/PublicNavbar';
import '../index.css';

function ScrollToTopBtn() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggle = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', toggle);
    return () => window.removeEventListener('scroll', toggle);
  }, []);

  return visible ? (
    <button
      className="btn btn-primary position-fixed bottom-0 end-0 m-4 rounded-circle shadow"
      style={{ zIndex: 1050 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
    >
      ↑
    </button>
  ) : null;
}

function Home() {
  const heroImages = [
    'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1556742400-b5c1a4ebd0a0?auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1494173853739-c21f58b16055?auto=format&fit=crop&w=1470&q=80',
    'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1470&q=80',
  ];

  const features = [
    { icon: '📋', title: 'Créer un compte', desc: 'Inscrivez-vous en quelques secondes.' },
    { icon: '🔑', title: 'Connexion', desc: 'Accédez à votre espace sécurisé.' },
    { icon: '📄', title: 'Faire une demande', desc: 'Remplissez un formulaire simple.' },
    { icon: '📥', title: 'Télécharger', desc: 'Obtenez vos documents instantanément.' },
  ];

  return (
    <>
      <PublicNavbar />

      {/* Hero Carousel */}
      <div id="heroCarousel" className="carousel slide carousel-fade" data-bs-ride="carousel">
        <div className="carousel-inner" style={{ height: '90vh' }}>
          {heroImages.map((src, index) => (
            <div
              key={index}
              className={`carousel-item ${index === 0 ? 'active' : ''}`}
              style={{
                backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url(${src})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '90vh',
              }}
            >
              <div className="d-flex align-items-center justify-content-center h-100 text-white text-center">
                <div>
                  <h1 className="display-3 fw-bold">Bienvenue sur DocManager</h1>
                  <p className="lead fs-4 mb-4">
                    Simplifiez vos démarches administratives en quelques clics.
                  </p>
                  <a href="/register" className="btn btn-light btn-lg me-3 shadow">S'inscrire</a>
                  <a href="/login" className="btn btn-outline-light btn-lg shadow">Se connecter</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Comment ça marche */}
      <main className="container my-5">
        <motion.section
          className="mb-5 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4">Comment ça marche ?</h2>
          <div className="row g-4 justify-content-center">
            {features.map((step, i) => (
              <motion.div
                key={i}
                className="col-md-3"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              >
                <div className="card h-100 shadow border-0">
                  <div className="card-body text-center">
                    <div className="mb-3 fs-1 text-primary">{step.icon}</div>
                    <h5>{step.title}</h5>
                    <p>{step.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Pourquoi créer un compte ? */}
        <motion.section
          className="p-5 bg-light rounded shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="mb-4 text-center">Pourquoi créer un compte ?</h2>
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0 text-center">
              <img
                src="src/assets/Happy-PC-user-e1459414323390.jpg"
                alt="Illustration utilisateur"
                className="img-fluid"
                style={{ maxHeight: '300px' }}
              />
            </div>
            <div className="col-md-6">
              <p className="fs-5 mb-4">
                Gagnez en rapidité, recevez des alertes instantanées et accédez à vos documents à tout moment.
              </p>
              <ul className="list-unstyled fs-5">
                <li>✅ Espace sécurisé personnel</li>
                <li>✅ Notifications en temps réel</li>
                <li>✅ Accès 24h/24 et 7j/7</li>
              </ul>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4 mt-5">
        <div className="container">
          <small>&copy; {new Date().getFullYear()} DocManager. Tous droits réservés.</small>
          <div className="mt-2">
            <a href="#" className="text-white me-3">Contact</a>
            <a href="#" className="text-white me-3">Aide</a>
            <a href="#" className="text-white">Politique de confidentialité</a>
          </div>
        </div>
      </footer>

      {/* Scroll To Top */}
      <ScrollToTopBtn />
    </>
  );
}

export default Home;
