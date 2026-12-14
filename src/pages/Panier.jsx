import { Link, useNavigate } from "react-router-dom";
import ResumeCommande from "../components/ResumeCommande";

export default function Panier({ panier, modifierQuantite, supprimerProduit }) {
  const navigate = useNavigate();
  let sousTotal = 0;
  panier.forEach((article) => {
    sousTotal = sousTotal + article.prix * article.quantite;
  });
  const fraisLivraison = sousTotal === 0 || sousTotal >= 3000 ? 0 : 50;
  const total = sousTotal + fraisLivraison;
  const nombreArticles = panier.reduce((totalArticles, article) => totalArticles + article.quantite, 0);

  return (
    <main className="conteneur page panier-page">
      <div className="fil-ariane"><Link to="/">Accueil</Link>　/　Panier</div>
      <h1 className="titre-panier">Mon Panier ({nombreArticles} articles)</h1>

      {panier.length === 0 ? (
        <div className="panier-vide">
          <h2>Votre panier est vide</h2>
          <Link to="/catalogue" className="bouton bouton-marron">Continuer mes achats</Link>
        </div>
      ) : (
        <div className="panier-layout">
          <section className="liste-panier">
            {panier.map((article) => (
              <article className="article-panier" key={article.id + article.couleurChoisie}>
                <img src={article.image} alt={article.nom} />
                <div className="article-panier-info">
                  <strong>{article.nom}</strong>
                  <span>{article.prix.toLocaleString("fr-FR")} DH</span>
                  <div className="quantite-panier">
                    <button type="button" onClick={() => modifierQuantite(article.id, article.couleurChoisie, -1)}>−</button>
                    <span>{article.quantite}</span>
                    <button type="button" onClick={() => modifierQuantite(article.id, article.couleurChoisie, 1)}>+</button>
                  </div>
                </div>
                <div className="article-panier-fin">
                  <strong>{(article.prix * article.quantite).toLocaleString("fr-FR")} DH</strong>
                  <button type="button" className="supprimer" onClick={() => supprimerProduit(article.id, article.couleurChoisie)}>Supprimer</button>
                </div>
              </article>
            ))}
            <Link to="/catalogue" className="continuer-achats">← Continuer mes achats</Link>
          </section>

          <ResumeCommande
            sousTotal={sousTotal}
            fraisLivraison={fraisLivraison}
            total={total}
            texteBouton="Passer la commande"
            actionBouton={() => navigate("/validation")}
          />
        </div>
      )}
    </main>
  );
}