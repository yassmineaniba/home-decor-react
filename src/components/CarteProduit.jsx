import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

export default function CarteProduit({ produit, ajouterAuPanier }) {
  const [favori, setFavori] = useState(false);
  const navigate = useNavigate();

  function gererAjoutPanier() {
    ajouterAuPanier(produit);
    navigate("/panier");
  }

  return (
    <article className="carte-produit">
      <Link to={"/fiche-produit/" + produit.id} className="image-produit">
        <img src={produit.image} alt={produit.nom} />
      </Link>

      <button
        type="button"
        className={favori ? "bouton-favori favori-actif" : "bouton-favori"}
        onClick={() => setFavori(!favori)}
        aria-label="Ajouter aux favoris"
      >
        {favori ? "♥" : "♡"}
      </button>

      <div className="informations-produit">
        <span className="categorie-produit">{produit.categorie}</span>

        <Link to={"/fiche-produit/" + produit.id} className="nom-produit">
          {produit.nom}
        </Link>

        <div className="note-produit">
          ★ {produit.note} ({produit.avis} avis)
        </div>

        <div className="bas-produit">
          <strong>{produit.prix.toLocaleString("fr-FR")} DH</strong>

          <button
            type="button"
            className="bouton-ajout-petit"
            onClick={gererAjoutPanier}
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    </article>
  );
}