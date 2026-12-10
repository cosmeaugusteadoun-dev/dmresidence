/* ===== Logements (4 types, une page détail chacun) =====
   id (unique, sans espace ni accent : utilisé dans chambre.html?id=... et dans sitemap.xml),
   name / tagline / desc (français) et en: { name, tagline, desc } (anglais),
   images (fichiers de assets/images/ ; la 1re = couverture et fond du hero ; une seule image = pas de boutons),
   air : 'vent' | 'clim', salon : appartement (salon + cuisine), tv / fridge : true seulement si le logement en a un.
   Chaque type affiche « Lit 3 places ou 2 places bien confortable ». */
var ROOMS = [
  { id: 'studio-ventile', name: 'Studio ventilé', air: 'vent', tv: true,
    tagline: 'Simple, propre et accessible',
    desc: 'Un studio ventilé à Cotonou avec un lit 3 places ou 2 places bien confortable et une salle de bain, pour un séjour tranquille à petit prix. Séjour à l’heure ou à la nuit selon disponibilité.',
    en: { name: 'Fan-cooled studio', tagline: 'Simple, clean and affordable',
      desc: 'A fan-cooled studio in Cotonou with a comfortable 3-person or 2-person bed and a bathroom, for a quiet stay at a low price. Stay by the hour or by the night, subject to availability.' },
    images: ['studio-ventile-1.webp', 'studio-ventile-2.webp', 'studio-ventile-3.webp'] },
  { id: 'studio-climatise', name: 'Studio climatisé', air: 'clim', tv: true,
    tagline: 'Le confort de la climatisation',
    desc: 'Un studio climatisé à Cotonou avec un lit 3 places ou 2 places bien confortable et une salle de bain, pour vous rafraîchir à petit prix. Séjour à l’heure ou à la nuit selon disponibilité.',
    en: { name: 'Air-conditioned studio', tagline: 'The comfort of air conditioning',
      desc: 'An air-conditioned studio in Cotonou with a comfortable 3-person or 2-person bed and a bathroom, to cool down at a low price. Stay by the hour or by the night, subject to availability.' },
    images: ['studio-climatise-1.webp', 'studio-climatise-2.webp', 'studio-climatise-3.webp'] },
  { id: 'appartement-ventile', name: 'Appartement meublé ventilé', air: 'vent', salon: true, tv: true,
    tagline: 'Tout le confort d’un chez-soi',
    desc: 'Un appartement meublé ventilé à Cotonou avec salon, cuisine, salle de bain et un lit 3 places ou 2 places bien confortable, pour séjourner comme à la maison.',
    en: { name: 'Furnished fan-cooled apartment', tagline: 'All the comfort of home',
      desc: 'A furnished fan-cooled apartment in Cotonou with a living room, a kitchen, a bathroom and a comfortable 3-person or 2-person bed, to stay as if you were at home.' },
    images: ['appartement-ventile-1.webp', 'appartement-ventile-2.webp', 'appartement-ventile-3.webp'] },
  { id: 'appartement-climatise', name: 'Appartement meublé climatisé', air: 'clim', salon: true, tv: true,
    tagline: 'Un chez-soi bien rafraîchi',
    desc: 'Un appartement meublé climatisé à Cotonou avec salon, cuisine, salle de bain et un lit 3 places ou 2 places bien confortable, pour séjourner comme à la maison.',
    en: { name: 'Furnished air-conditioned apartment', tagline: 'A cool home away from home',
      desc: 'A furnished air-conditioned apartment in Cotonou with a living room, a kitchen, a bathroom and a comfortable 3-person or 2-person bed, to stay as if you were at home.' },
    images: ['appartement-climatise-1.webp', 'appartement-climatise-2.webp', 'appartement-climatise-3.webp', 'appartement-climatise-4.webp', 'appartement-climatise-5.webp'] }
];

/* ===== Photos de la galerie =====
   f : fichier dans assets/images/ ; alt / en : description précise en français / anglais (Google Images).
   L’accueil affiche les 6 premières ; photos.html les affiche toutes. */
var PHOTOS = [
  { f: 'devanture-dm-residence-hoteliere.webp', alt: 'Devanture de DM Résidence Hôtelière à Mènontin, Cotonou', en: 'Front of DM Résidence Hôtelière in Mènontin, Cotonou' },
  { f: 'galerie-1.webp', alt: 'Appartement meublé à Cotonou – DM Résidence Hôtelière', en: 'Furnished apartment in Cotonou – DM Résidence Hôtelière' },
  { f: 'galerie-2.webp', alt: 'Chambre climatisée à Cotonou – DM Résidence Hôtelière', en: 'Air-conditioned room in Cotonou – DM Résidence Hôtelière' },
  { f: 'galerie-3.webp', alt: 'Studio à Cotonou – DM Résidence Hôtelière', en: 'Studio in Cotonou – DM Résidence Hôtelière' },
  { f: 'galerie-4.webp', alt: 'Bar-restaurant de DM Résidence Hôtelière à Cotonou', en: 'Bar and restaurant at DM Résidence Hôtelière in Cotonou' },
  { f: 'galerie-5.webp', alt: 'Salle de fête de DM Résidence Hôtelière à Cotonou', en: 'Party hall at DM Résidence Hôtelière in Cotonou' },
  { f: 'galerie-6.webp', alt: 'Chambre meublée ventilée de DM Résidence Hôtelière à Cotonou', en: 'Furnished ventilated room at DM Résidence Hôtelière in Cotonou' },
];