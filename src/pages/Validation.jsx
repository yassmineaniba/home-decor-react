import { useState } from "react";
import { Link } from "react-router-dom";
import ResumeCommande from "../components/ResumeCommande";

export default function Validation({ panier, viderPanier }) {
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    adresse: "",
    ville: "",
    codePostal: "",
    livraison: "standard",
    paiement: "livraison",
  });
  const [errors, setErrors] = useState({});
  const [commandeConfirmee, setCommandeConfirmee] = useState(false);
  const [reference, setReference] = useState("");

  let sousTotal = 0;
  panier.forEach((article) => {
    sousTotal = sousTotal + article.prix * article.quantite;
  });

  const fraisLivraison =
    sousTotal === 0 ? 0 : formData.livraison === "express" ? 100 : 50;
  const total = sousTotal + fraisLivraison;

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((ancienEtat) => ({
      ...ancienEtat,
      [name]: value,
    }));
  }

  function validateForm(data) {
    const erreurs = {};
    if (!data.nom.trim()) erreurs.nom = "Le nom est obligatoire.";
    if (!data.prenom.trim()) erreurs.prenom = "Le prénom est obligatoire.";
    if (!data.email.trim()) erreurs.email = "L'email est obligatoire.";
    else if (!data.email.includes("@"))
      erreurs.email = "Format email invalide.";
    if (!data.telephone.trim())
      erreurs.telephone = "Le téléphone est obligatoire.";
    if (!data.adresse.trim()) erreurs.adresse = "L'adresse est obligatoire.";
    if (!data.ville.trim()) erreurs.ville = "La ville est obligatoire.";
    if (!data.codePostal.trim())
      erreurs.codePostal = "Le code postal est obligatoire.";
    return erreurs;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const erreursFormulaire = validateForm(formData);
    setErrors(erreursFormulaire);

    if (Object.keys(erreursFormulaire).length === 0 && panier.length > 0) {
      setReference("HD-2026-" + Math.floor(1000 + Math.random() * 9000));
      setCommandeConfirmee(true);
      viderPanier();
    }
  }

  if (commandeConfirmee) {
    return (
      <main className="conteneur page confirmation-page">
        <div className="confirmation-carte">
          <span className="confirmation-symbole">✓</span>
          <h1>Merci pour votre commande !</h1>
          <p>Votre commande a été confirmée avec succès.</p>
          <strong>Référence : {reference}</strong>
          <Link to="/" className="bouton bouton-marron">
            Retour à l'accueil
          </Link>
        </div>
      </main>
    );
  }

  if (panier.length === 0) {
    return (
      <main className="conteneur page panier-vide">
        <h2>Votre panier est vide</h2>
        <Link to="/catalogue" className="bouton bouton-marron">
          Retour au catalogue
        </Link>
      </main>
    );
  }

  return (
    <main className="conteneur page validation-page">
      <div className="fil-ariane">
        <Link to="/">Accueil</Link> / <Link to="/panier">Panier</Link> /{" "}
        Validation
      </div>
      <h1 className="titre-validation">Finaliser ma commande</h1>

      <form className="validation-layout" onSubmit={handleSubmit}>
        <div className="formulaire-validation">
          <section className="bloc-formulaire">
            <h2>1. Informations personnelles</h2>
            <div className="champs-formulaire">
              <label>
                Nom *
                <input
                  name="nom"
                  value={formData.nom}
                  onChange={handleChange}
                  placeholder="Nom"
                />
                {errors.nom && <small className="erreur">{errors.nom}</small>}
              </label>
              <label>
                Prénom *
                <input
                  name="prenom"
                  value={formData.prenom}
                  onChange={handleChange}
                  placeholder="Prénom"
                />
                {errors.prenom && (
                  <small className="erreur">{errors.prenom}</small>
                )}
              </label>
              <label>
                Email *
                <input
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Email"
                />
                {errors.email && (
                  <small className="erreur">{errors.email}</small>
                )}
              </label>
              <label>
                Téléphone *
                <input
                  name="telephone"
                  value={formData.telephone}
                  onChange={handleChange}
                  placeholder="Téléphone"
                />
                {errors.telephone && (
                  <small className="erreur">{errors.telephone}</small>
                )}
              </label>
            </div>
          </section>

          <section className="bloc-formulaire">
            <h2>2. Adresse de livraison</h2>
            <div className="champs-formulaire">
              <label className="champ-large">
                Adresse *
                <input
                  name="adresse"
                  value={formData.adresse}
                  onChange={handleChange}
                  placeholder="Adresse"
                />
                {errors.adresse && (
                  <small className="erreur">{errors.adresse}</small>
                )}
              </label>
              <label>
                Ville *
                <input
                  name="ville"
                  value={formData.ville}
                  onChange={handleChange}
                  placeholder="Ville"
                />
                {errors.ville && (
                  <small className="erreur">{errors.ville}</small>
                )}
              </label>
              <label>
                Code postal *
                <input
                  name="codePostal"
                  value={formData.codePostal}
                  onChange={handleChange}
                  placeholder="Code postal"
                />
                {errors.codePostal && (
                  <small className="erreur">{errors.codePostal}</small>
                )}
              </label>
            </div>
          </section>

          <section className="bloc-formulaire">
            <h2>3. Mode de livraison</h2>
            <label className="choix-radio">
              <input
                type="radio"
                name="livraison"
                value="standard"
                checked={formData.livraison === "standard"}
                onChange={handleChange}
              />
              Livraison standard (2 à 5 jours) — 50 DH
            </label>
            <label className="choix-radio">
              <input
                type="radio"
                name="livraison"
                value="express"
                checked={formData.livraison === "express"}
                onChange={handleChange}
              />
              Livraison express (1 à 2 jours) — 100 DH
            </label>
          </section>

          <section className="bloc-formulaire">
            <h2>4. Mode de paiement</h2>
            <label className="choix-radio">
              <input
                type="radio"
                name="paiement"
                value="carte"
                checked={formData.paiement === "carte"}
                onChange={handleChange}
              />
              Carte bancaire (simulation)
            </label>
            <label className="choix-radio">
              <input
                type="radio"
                name="paiement"
                value="livraison"
                checked={formData.paiement === "livraison"}
                onChange={handleChange}
              />
              Paiement à la livraison
            </label>
          </section>

          <p className="champs-obligatoires">* Champs obligatoires</p>
        </div>

        <div className="colonne-recapitulatif">
          <div className="recapitulatif-articles">
            <h2>Résumé de commande</h2>
            {panier.map((article) => (
              <div
                className="article-recapitulatif"
                key={article.id + article.couleurChoisie}
              >
                <img src={article.image} alt={article.nom} />
                <span>
                  {article.nom}
                  <small>
                    {article.quantite} ×{" "}
                    {article.prix.toLocaleString("fr-FR")} DH
                  </small>
                </span>
                <strong>
                  {(article.prix * article.quantite).toLocaleString("fr-FR")} DH
                </strong>
              </div>
            ))}
          </div>
          <ResumeCommande
            sousTotal={sousTotal}
            fraisLivraison={fraisLivraison}
            total={total}
          />
          <button
            type="submit"
            className="bouton bouton-marron bouton-large bouton-confirmer"
          >
            Confirmer la commande
          </button>
        </div>
      </form>
    </main>
  );
}