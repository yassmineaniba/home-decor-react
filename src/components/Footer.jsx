import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="conteneur footer-interieur">
        <div className="footer-bloc footer-marque">
          <strong>HOME DÉCOR</strong>
          <p>Transformez votre intérieur en un espace qui vous ressemble.</p>
        </div>
        <div className="footer-bloc">
          <strong>Navigation</strong>
          <Link to="/">Accueil</Link>
          <Link to="/catalogue">Catalogue</Link>
          <Link to="/panier">Panier</Link>
        </div>
        <div className="footer-bloc">
          <strong>Contact</strong>
          <span>contact@homedecor.ma</span>
          <span>Maroc</span>
        </div>
        <div className="footer-bloc">
          <strong>Suivez-nous</strong>
          <span>Instagram</span>
          <span>Facebook</span>
        </div>
      </div>
      <div className="footer-bas">© 2026 HOME DÉCOR — Tous droits réservés.</div>
    </footer>
  );
}