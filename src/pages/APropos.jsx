import { Link } from "react-router-dom";

export default function APropos() {
  return (
    <main className="conteneur page a-propos-page">
      <div className="fil-ariane"><Link to="/">Accueil</Link>　/　À propos</div>
      <h1>À propos de HOME DÉCOR</h1>
      <p>HOME DÉCOR vous accompagne pour créer un intérieur chaleureux, simple et élégant.</p>
      <Link to="/catalogue" className="bouton bouton-marron">Découvrir le catalogue</Link>
    </main>
  );
}