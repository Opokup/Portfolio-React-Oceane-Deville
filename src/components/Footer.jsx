import { NavLink } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="bg-dark text-light py-5">
      <div className="container">
        <div className="footer-inner mx-auto">
          <div className="row g-2 justify-content-center">

            {/* Colonne 1 */}
            <div className="col-md-4">
              <h3>John Doe</h3>
              <p className="mb-1">Av. Gustave Eiffel</p>
              <p className="mb-1">75007 Paris</p>
              <p className="mb-1">10 20 30 40 50</p>
              <p>john.doe@gmail.com</p>

              <div className="d-flex gap-3 mt-3">
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="nofollow noreferrer"
                  className="social-icon"
                >
                  <i className="bi bi-github"></i>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="nofollow noreferrer"
                  className="social-icon"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
                <a
                  href="https://twitter.com"
                  target="_blank"
                  rel="nofollow noreferrer"
                  className="social-icon"
                >
                  <i className="bi bi-twitter"></i>
                </a>
              </div>
            </div>

            {/* Colonne 2 */}
            <div className="col-md-4">
              <h3>Liens utiles</h3>
              <ul className="list-unstyled">
                <li><NavLink to="/" className="footer-link">Accueil</NavLink></li>
                <li><NavLink to="/services" className="footer-link">Services</NavLink></li>
                <li><NavLink to="/portfolio" className="footer-link">Réalisations</NavLink></li>
                <li><NavLink to="/contact" className="footer-link">Contact</NavLink></li>
                <li><NavLink to="/mentions-legales" className="footer-link">Mentions légales</NavLink></li>
              </ul>
            </div>

            {/* Colonne 3 */}
            <div className="col-md-4">
              <h3>Mes dernières réalisations</h3>
              <ul className="list-unstyled">
                <li><NavLink to="/portfolio" className="footer-link">Fresh Food</NavLink></li>
                <li><NavLink to="/portfolio" className="footer-link">Restaurant Akira</NavLink></li>
                <li><NavLink to="/portfolio" className="footer-link">Espace Bien-être</NavLink></li>
                <li><NavLink to="/portfolio" className="footer-link">Seo</NavLink></li>
                <li><NavLink to="/portfolio" className="footer-link">Création d'une API</NavLink></li>
                <li><NavLink to="/portfolio" className="footer-link">Maquette d'un site web</NavLink></li>
              </ul>
            </div>

            <div className="text-center text muted mt-4 small">
              © {new Date().getFullYear()} John Doe. Tous droits réservés.
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
