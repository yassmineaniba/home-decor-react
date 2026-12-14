import { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { produits } from "../data/produits";

export default function FicheProduit({ ajouterAuPanier }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const produit = produits.find(
    (element) => element.id === Number(id)
  );

  const [quantite, setQuantite] = useState(1);
  const [couleur, setCouleur] = useState("Beige");
  const [onglet, setOnglet] = useState("caracteristiques");
  const [imageActive, setImageActive] = useState("");

  useEffect(() => {
    if (produit) {
      setQuantite(1);
      setCouleur(produit.couleur);
      setOnglet("caracteristiques");
      setImageActive(produit.image);
    }
  }, [produit]);

  if (!produit) {
    return (
      <main className="conteneur page message-vide">
        <h2>Produit introuvable</h2>
        <Link to="/catalogue" className="bouton bouton-marron">
          Retour au catalogue
        </Link>
      </main>
    );
  }

  const galerieImages = produit.imagesGalerie || [
    produit.image,
    produit.image,
    produit.image,
  ];

  const produitsSimilaires = produits
    .filter((element) => element.id !== produit.id)
    .slice(0, 4);

  function ajouter() {
    ajouterAuPanier(produit, quantite, couleur);
    navigate("/panier");
  }

  return (
    <main className="conteneur page fiche-page">
      <div className="fil-ariane">
        <Link to="/">Accueil</Link> /{" "}
        <Link to="/catalogue">Catalogue</Link> /{" "}
        {produit.categorie} / {produit.nom}
      </div>

      <div className="fiche-layout">
        {/* 1. Galerie à gauche (Grande photo + 3 petites photos) */}
        <div className="galerie-produit">
          <img
            className="photo-principale"
            src={imageActive || produit.image}
            alt={produit.nom}
          />
          <div className="petites-photos">
            {galerieImages.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${produit.nom} vue ${index + 1}`}
                onClick={() => setImageActive(img)}
                style={{
                  cursor: "pointer",
                  border:
                    (imageActive || produit.image) === img
                      ? "2px solid #80634D"
                      : "2px solid transparent",
                }}
              />
            ))}
          </div>
        </div>

        {/* 2. Détails du produit au centre */}
        <section className="details-produit">
          <span>{produit.categorie}</span>
          <h1>{produit.nom}</h1>
          <p className="avis-produit">
            ★ {produit.note} ({produit.avis} avis)
          </p>
          <strong className="prix-fiche">
            {produit.prix.toLocaleString("fr-FR")} DH
          </strong>
          <p className="description-fiche">{produit.description}</p>

          <div className="choix-couleur">
            <strong>Couleur : {couleur}</strong>
            <div className="boutons-couleur">
              <button
                type="button"
                className={
                  couleur === "Beige"
                    ? "couleur-beige couleur-active"
                    : "couleur-beige"
                }
                onClick={() => setCouleur("Beige")}
              >
                Beige
              </button>
              <button
                type="button"
                className={
                  couleur === "Blanc"
                    ? "couleur-blanc couleur-active"
                    : "couleur-blanc"
                }
                onClick={() => setCouleur("Blanc")}
              >
                Blanc
              </button>
              <button
                type="button"
                className={
                  couleur === "Bois"
                    ? "couleur-bois couleur-active"
                    : "couleur-bois"
                }
                onClick={() => setCouleur("Bois")}
              >
                Bois
              </button>
            </div>
          </div>

          <div className="choix-quantite">
            <strong>Quantité :</strong>
            <button
              type="button"
              onClick={() => setQuantite(Math.max(1, quantite - 1))}
            >
              −
            </button>
            <span>{quantite}</span>
            <button
              type="button"
              onClick={() => setQuantite(quantite + 1)}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="bouton bouton-marron bouton-large"
            onClick={ajouter}
          >
            Ajouter au panier
          </button>
        </section>

        {/* 3. Produits similaires à droite */}
        <aside className="produits-similaires">
          <h3>Produits similaires</h3>
          {produitsSimilaires.map((element) => (
            <Link
              to={"/fiche-produit/" + element.id}
              className="mini-produit"
              key={element.id}
            >
              <img src={element.image} alt={element.nom} />
              <span>
                {element.nom}
                <strong>
                  {element.prix.toLocaleString("fr-FR")} DH
                </strong>
              </span>
            </Link>
          ))}
        </aside>
      </div>

      {/* 4. Onglets Caractéristiques / Avis / Livraison */}
      <section className="informations-fiche">
        <div className="onglets-fiche">
          <button
            type="button"
            className={onglet === "caracteristiques" ? "onglet-actif" : ""}
            onClick={() => setOnglet("caracteristiques")}
          >
            Caractéristiques
          </button>
          <button
            type="button"
            className={onglet === "avis" ? "onglet-actif" : ""}
            onClick={() => setOnglet("avis")}
          >
            Avis
          </button>
          <button
            type="button"
            className={onglet === "livraison" ? "onglet-actif" : ""}
            onClick={() => setOnglet("livraison")}
          >
            Livraison
          </button>
        </div>

        {onglet === "caracteristiques" && (
          <div className="texte-onglet">
            <p>Style : Scandinave / Moderne</p>
            <p>Matière : {produit.matiere}</p>
            <p>Dimensions : {produit.dimensions}</p>
            <p>Couleur : {couleur}</p>
          </div>
        )}

        {onglet === "avis" && (
          <p className="texte-onglet">
            ★ {produit.note}/5 — {produit.avis} avis clients.
          </p>
        )}

        {onglet === "livraison" && (
          <p className="texte-onglet">
            Livraison standard sous 2 à 5 jours ouvrables.
          </p>
        )}
      </section>
    </main>
  );
}