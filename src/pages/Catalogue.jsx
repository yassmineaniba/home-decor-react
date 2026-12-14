import { useState } from "react";
import { Link } from "react-router-dom";
import { produits, categories } from "../data/produits";
import CarteProduit from "../components/CarteProduit";

export default function Catalogue({ ajouterAuPanier }) {
  const [recherche, setRecherche] = useState("");
  const [categorie, setCategorie] = useState("Toutes");
  const [tri, setTri] = useState("normal");
  const [prixMaximum, setPrixMaximum] = useState("5000");

  let listeProduits = produits.filter((produit) => {
    const nomCorrespond = produit.nom.toLowerCase().includes(recherche.toLowerCase());
    const categorieCorrespond = categorie === "Toutes" || produit.categorie === categorie;
    const prixCorrespond = produit.prix <= Number(prixMaximum);
    return nomCorrespond && categorieCorrespond && prixCorrespond;
  });

  if (tri === "croissant") {
    listeProduits = [...listeProduits].sort((a, b) => a.prix - b.prix);
  }
  if (tri === "decroissant") {
    listeProduits = [...listeProduits].sort((a, b) => b.prix - a.prix);
  }

  return (
    <main className="conteneur page catalogue-page">
      <div className="fil-ariane"><Link to="/">Accueil</Link>　/　Catalogue</div>
      <div className="titre-page titre-catalogue">
        <h1>Catalogue</h1>
      </div>

      <div className="catalogue-layout">
        <aside className="filtres">
          <h3>Catégorie :</h3>
          {categories.map((nomCategorie) => (
            <button
              key={nomCategorie}
              type="button"
              className={categorie === nomCategorie ? "filtre-actif" : "filtre-option"}
              onClick={() => setCategorie(nomCategorie)}
            >
              {nomCategorie}
            </button>
          ))}
          <h3>Prix :</h3>
          <input
            type="range"
            min="200"
            max="5000"
            step="100"
            value={prixMaximum}
            onChange={(event) => setPrixMaximum(event.target.value)}
          />
          <p>Jusqu'à {Number(prixMaximum).toLocaleString("fr-FR")} DH</p>
          <h3>Style / Matière :</h3>
          <span>□ Moderne</span>
          <span>□ Bois</span>
          <span>□ Beige</span>
        </aside>

        <section className="catalogue-resultats">
          <div className="barre-catalogue">
            <input
              type="text"
              value={recherche}
              onChange={(event) => setRecherche(event.target.value)}
              placeholder="Rechercher un produit..."
            />
            <select value={tri} onChange={(event) => setTri(event.target.value)}>
              <option value="normal">Trier par : Nouveautés</option>
              <option value="croissant">Prix croissant</option>
              <option value="decroissant">Prix décroissant</option>
            </select>
          </div>
          <p className="nombre-resultats">{listeProduits.length} produits trouvés</p>
          {listeProduits.length > 0 ? (
            <div className="grille-produits trois-colonnes">
              {listeProduits.map((produit) => (
                <CarteProduit key={produit.id} produit={produit} ajouterAuPanier={ajouterAuPanier} />
              ))}
            </div>
          ) : (
            <div className="message-vide">Aucun produit trouvé.</div>
          )}
        </section>
      </div>
    </main>
  );
}