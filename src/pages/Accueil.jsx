import { Link } from "react-router-dom";
import { produits } from "../data/produits";
import CarteProduit from "../components/CarteProduit";

export default function Accueil({ ajouterAuPanier }) {
  return (
    <main className="conteneur accueil">
      <section className="banniere-accueil">
        <div className="texte-banniere">
          <h1>Transformez votre intérieur</h1>
          <p>Découvrez notre collection de meubles et de décoration pour créer un espace qui vous ressemble.</p>
          <Link to="/catalogue" className="bouton bouton-marron">Découvrir nos produits</Link>
        </div>
        <img
          src="/images/banniere.png"
          alt="Salon chaleureux"
        />
      </section>

      <section className="section-accueil">
        <div className="titre-section">
          <h2>Catégories</h2>
        </div>
        <div className="grille-categories">
          <Link to="/catalogue" className="carte-categorie">
            <img src="/images/cat-meubles.png" alt="Meubles" />
            <span>Meubles</span>
          </Link>
          <Link to="/catalogue" className="carte-categorie">
            <img src="/images/cat-decoration.png" alt="Décoration" />
            <span>Décoration</span>
          </Link>
          <Link to="/catalogue" className="carte-categorie">
            <img src="/images/cat-accessoires.png" alt="Accessoires" />
            <span>Accessoires</span>
          </Link>
          <Link to="/catalogue" className="carte-categorie">
            <img src="/images/cat-textiles.png" alt="Textiles" />
            <span>Textiles</span>
          </Link>
        </div>
      </section>

      <section className="section-accueil produits-accueil">
        <div className="titre-section">
          <h2>Produits populaires</h2>
          <Link to="/catalogue" className="lien-section">Voir tout</Link>
        </div>
        <div className="grille-produits quatre-colonnes">
          {produits.slice(0, 4).map((produit) => (
            <CarteProduit key={produit.id} produit={produit} ajouterAuPanier={ajouterAuPanier} />
          ))}
        </div>
      </section>
    </main>
  );
}