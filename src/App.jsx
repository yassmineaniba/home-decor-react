
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Accueil from "./pages/Accueil";
import Catalogue from "./pages/Catalogue";
import FicheProduit from "./pages/FicheProduit";
import Panier from "./pages/Panier";
import Validation from "./pages/Validation";
import APropos from "./pages/APropos";

export default function App() {
  const [panier, setPanier] = useState(() => {
    const panierSauvegarde = localStorage.getItem("panierHomeDecor");
    return panierSauvegarde ? JSON.parse(panierSauvegarde) : [];
  });

  useEffect(() => {
    localStorage.setItem("panierHomeDecor", JSON.stringify(panier));
  }, [panier]);

  function ajouterAuPanier(produit, quantite = 1, couleur = produit.couleur) {
    const existe = panier.find(
      (article) =>
        article.id === produit.id &&
        article.couleurChoisie === couleur
    );

    let panierMisAJour;

    if (existe) {
      panierMisAJour = panier.map((article) => {
        if (
          article.id === produit.id &&
          article.couleurChoisie === couleur
        ) {
          return {
            ...article,
            quantite: article.quantite + quantite
          };
        }
        return article;
      });
    } else {
      const nouvelArticle = {
        ...produit,
        quantite: quantite,
        couleurChoisie: couleur
      };

      panierMisAJour = [...panier, nouvelArticle];
    }

    setPanier(panierMisAJour);
  }

  function modifierQuantite(id, couleur, changement) {
    const panierMisAJour = panier.map((article) => {
      if (
        article.id === id &&
        article.couleurChoisie === couleur
      ) {
        return {
          ...article,
          quantite: Math.max(1, article.quantite + changement)
        };
      }
      return article;
    });

    setPanier(panierMisAJour);
  }

  function supprimerProduit(id, couleur) {
    const panierMisAJour = panier.filter(
      (article) =>
        !(article.id === id && article.couleurChoisie === couleur)
    );

    setPanier(panierMisAJour);
  }

  function viderPanier() {
    setPanier([]);
  }

  const nombreArticles = panier.reduce(
    (total, article) => total + article.quantite,
    0
  );

  return (
    <div className="application">
      <Header nombreArticles={nombreArticles} />

      <Routes>
        <Route
          path="/"
          element={<Accueil ajouterAuPanier={ajouterAuPanier} />}
        />

        <Route
          path="/catalogue"
          element={<Catalogue ajouterAuPanier={ajouterAuPanier} />}
        />

        <Route
          path="/fiche-produit/:id"
          element={<FicheProduit ajouterAuPanier={ajouterAuPanier} />}
        />

        <Route
          path="/panier"
          element={
            <Panier
              panier={panier}
              modifierQuantite={modifierQuantite}
              supprimerProduit={supprimerProduit}
            />
          }
        />

        <Route
          path="/validation"
          element={
            <Validation
              panier={panier}
              viderPanier={viderPanier}
            />
          }
        />

        <Route path="/a-propos" element={<APropos />} />

        <Route
          path="*"
          element={<main className="conteneur page">Page introuvable</main>}
        />
      </Routes>

      <Footer />
    </div>
  );
}
