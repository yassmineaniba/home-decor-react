import { Link, NavLink } from "react-router-dom";

export default function Header({ nombreArticles }) {
  return (
    <header className="header">
      <div className="conteneur header-interieur">
        <Link to="/" className="logo">
          <span className="logo-lettre">H</span>
          <span className="logo-texte">
            HOME DÉCOR
            <small>MAISON • STYLE • CONFORT</small>
          </span>
        </Link>

        <nav className="navigation">
          <NavLink to="/">Accueil</NavLink>
          <NavLink to="/catalogue">Catalogue</NavLink>
          <NavLink to="/a-propos">À propos</NavLink>
          <NavLink to="/panier">Panier ({nombreArticles})</NavLink>
        </nav>
      </div>
    </header>
  );
}