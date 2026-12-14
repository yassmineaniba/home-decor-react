export default function ResumeCommande({ sousTotal, fraisLivraison, total, texteBouton, actionBouton }) {
  return (
    <aside className="resume-commande">
      <h2>Résumé de commande</h2>
      <div className="ligne-resume">
        <span>Sous-total</span>
        <strong>{sousTotal.toLocaleString("fr-FR")} DH</strong>
      </div>
      <div className="ligne-resume">
        <span>Livraison</span>
        <strong>{fraisLivraison.toLocaleString("fr-FR")} DH</strong>
      </div>
      <div className="ligne-total">
        <span>Total</span>
        <strong>{total.toLocaleString("fr-FR")} DH</strong>
      </div>
      {texteBouton && (
        <button type="button" className="bouton bouton-marron bouton-large" onClick={actionBouton}>
          {texteBouton}
        </button>
      )}
    </aside>
  );
}