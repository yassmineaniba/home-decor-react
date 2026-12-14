export const categories = ["Toutes", "Salon", "Salle à manger", "Luminaires", "Décoration"];

export const produits = [
  {
    id: 1,
    nom: "Canapé moderne",
    categorie: "Salon",
    prix: 999,
    note: 4.7,
    avis: 98,
    couleur: "Beige",
    matiere: "Tissu & Bois",
    dimensions: "210 x 90 x 85 cm",
    description: "Canapé moderne confortable au design épuré, idéal pour un salon chaleureux.",
    image: "/images/canape.png"
  },
  {
    id: 2,
    nom: "Fauteuil design",
    categorie: "Salon",
    prix: 789,
    note: 4.5,
    avis: 64,
    couleur: "Beige",
    matiere: "Tissu & Chêne",
    dimensions: "75 x 80 x 82 cm",
    description: "Fauteuil design ergonomique avec assise douce et pieds en bois naturel.",
    image: "/images/fauteuil.png"
  },
  {
    id: 3,
    nom: "Table basse scandinave",
    categorie: "Salon",
    prix: 1200,
    note: 4.7,
    avis: 126,
    couleur: "Bois",
    matiere: "Bois massif",
    dimensions: "110 x 60 x 42 cm",
    description: "Une table basse au design scandinave, parfaite pour un intérieur moderne.",
    image: "/images/table-basse.png",
    imagesGalerie: [
      "/images/table-angle1.png",
      "/images/table-angle2.png",
      "/images/table-angle3.png"
    ]
  },
  {
    id: 4,
    nom: "Lampe élégante",
    categorie: "Luminaires",
    prix: 590,
    note: 4.9,
    avis: 82,
    couleur: "Blanc",
    matiere: "Céramique & Lin",
    dimensions: "35 x 35 x 55 cm",
    description: "Lampe de table élégante offrant une lumière douce et apaisante.",
    image: "/images/lampe.png"
  },
  {
    id: 5,
    nom: "Tapis Doux",
    categorie: "Décoration",
    prix: 1190,
    note: 4.6,
    avis: 53,
    couleur: "Beige",
    matiere: "Laine tissée",
    dimensions: "200 x 140 cm",
    description: "Tapis doux aux tons neutres pour apporter de la chaleur à votre pièce.",
    image: "/images/tapis.png"
  },
  {
    id: 6,
    nom: "Étagère Bois",
    categorie: "Salle à manger",
    prix: 1290,
    note: 4.8,
    avis: 41,
    couleur: "Bois",
    matiere: "Bois naturel",
    dimensions: "90 x 35 x 160 cm",
    description: "Étagère minimaliste en bois pour exposer vos objets de décoration.",
    image: "/images/etagere.png"
  }
];