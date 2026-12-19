window.Adilou = window.Adilou || {};

window.Adilou.Config = {
  LEVELS: [
    {
      id: 'PS',
      shortName: 'PS',
      name: 'Petite Section',
      age: '3-4 ans',
      cycle: 'maternelle',
      color: '#ec4899',
      emoji: '🐣',
      autoSpeak: true,
      description: 'Couleurs, formes, chiffres de 1 à 5 et animaux.'
    },
    {
      id: 'MS',
      shortName: 'MS',
      name: 'Moyenne Section',
      age: '4-5 ans',
      cycle: 'maternelle',
      color: '#f97316',
      emoji: '🐥',
      autoSpeak: true,
      description: 'Lettres, syllabes frappées, chiffres jusqu’à 10 et suites.'
    },
    {
      id: 'GS',
      shortName: 'GS',
      name: 'Grande Section',
      age: '5-6 ans',
      cycle: 'maternelle',
      color: '#eab308',
      emoji: '🦋',
      autoSpeak: true,
      description: 'Sons d’attaque, petits mots, additions visuelles et saisons.'
    },
    {
      id: 'CP',
      shortName: 'CP',
      name: 'CP',
      age: '6-7 ans',
      cycle: 'cycle2',
      color: '#22c55e',
      emoji: '🌱',
      autoSpeak: false,
      description: 'Syllabes, sons complexes, calcul jusqu’à 20 et l’heure pile.'
    },
    {
      id: 'CE1',
      shortName: 'CE1',
      name: 'CE1',
      age: '7-8 ans',
      cycle: 'cycle2',
      color: '#14b8a6',
      emoji: '🐬',
      autoSpeak: false,
      description: 'Verbes et noms, présent, tables ×2 à ×5 et calcul mental.'
    },
    {
      id: 'CE2',
      shortName: 'CE2',
      name: 'CE2',
      age: '8-9 ans',
      cycle: 'cycle2',
      color: '#3b82f6',
      emoji: '🦊',
      autoSpeak: false,
      description: 'Classes de mots, futur, tables ×2 à ×9, périmètres et système solaire.'
    },
    {
      id: 'CM1',
      shortName: 'CM1',
      name: 'CM1',
      age: '9-10 ans',
      cycle: 'cycle3',
      color: '#8b5cf6',
      emoji: '🦅',
      autoSpeak: false,
      description: 'Homophones, passé composé, fractions, divisions et géographie.'
    },
    {
      id: 'CM2',
      shortName: 'CM2',
      name: 'CM2',
      age: '10-11 ans',
      cycle: 'cycle3',
      color: '#6366f1',
      emoji: '🚀',
      autoSpeak: false,
      description: 'Analyse de phrases, décimaux, pourcentages, aires et histoire.'
    }
  ],

  SUBJECTS: [
    {
      id: 'francais',
      name: 'La Maison des Mots',
      icon: '🏠',
      color: '#ef4444',
      bg: '#fee2e2',
      subtitles: {
        maternelle: 'Couleurs, Lettres & Sons',
        cycle2: 'Lecture, Grammaire & Conjugaison',
        cycle3: 'Français, Orthographe & Verbes'
      }
    },
    {
      id: 'maths',
      name: 'La Tour des Nombres',
      icon: '🔭',
      color: '#3b82f6',
      bg: '#dbeafe',
      subtitles: {
        maternelle: 'Compter & Formes',
        cycle2: 'Calcul, Tables & Heure',
        cycle3: 'Fractions, Décimaux & Géométrie'
      }
    },
    {
      id: 'decouverte',
      name: 'La Serre Découverte',
      icon: '🌿',
      color: '#22c55e',
      bg: '#dcfce7',
      subtitles: {
        maternelle: 'Animaux & Saisons',
        cycle2: 'Nature, Espace & Temps',
        cycle3: 'Sciences, Histoire & Géo'
      }
    },
    {
      id: 'logique',
      name: 'Le Labo Malice',
      icon: '🧩',
      color: '#8b5cf6',
      bg: '#ede9fe',
      subtitles: {
        maternelle: 'Intrus, Suites & Mémory',
        cycle2: 'Suites Logiques & Mémory',
        cycle3: 'Énigmes, Logique & Mémory'
      }
    }
  ],

  AVATARS: [
    { id: 'explorateur', name: 'Explorateur', emoji: '🧭', bg: '#ffedd5', hat: 'explorer' },
    { id: 'astronaute', name: 'Astronaute', emoji: '🧑‍🚀', bg: '#dbeafe', hat: 'star' },
    { id: 'jardinier', name: 'Jardinier', emoji: '🌻', bg: '#dcfce7', hat: 'leaf' },
    { id: 'artiste', name: 'Artiste', emoji: '🎨', bg: '#fce7f3', hat: 'beret' },
    { id: 'magicien', name: 'Magicien', emoji: '🧙', bg: '#ede9fe', hat: 'wizard' },
    { id: 'pirate', name: 'Pirate', emoji: '🏴‍☠️', bg: '#fef3c7', hat: 'bandana' }
  ],

  GARDEN_CATALOG: {
    seeds: [
      { id: 'tournesol', name: 'Tournesol', price: 15, stages: ['🌰', '🌱', '🌻'], desc: 'Rayonne de bonne humeur' },
      { id: 'fraise', name: 'Fraisier', price: 20, stages: ['🌰', '🌿', '🍓'], desc: 'Donne de jolies fraises' },
      { id: 'tulipe', name: 'Tulipe rose', price: 18, stages: ['🌰', '🌱', '🌷'], desc: 'Douce fleur du printemps' },
      { id: 'arcenciel', name: 'Fleur magique', price: 30, stages: ['✨', '🌿', '🌺'], desc: 'Brille sous le soleil' },
      { id: 'champignon', name: 'Champi-lutin', price: 25, stages: ['🌰', '🪴', '🍄'], desc: 'Maison des petits lutins' },
      { id: 'pasteque', name: 'Pastèque', price: 28, stages: ['🌰', '🌿', '🍉'], desc: 'Fraîche pour l’été !' },
      { id: 'cactus', name: 'Cactus rigolo', price: 24, stages: ['🌰', '🪴', '🌵'], desc: 'Aime le grand soleil' },
      { id: 'palmier', name: 'Palmier', price: 38, stages: ['🌰', '🌱', '🌴'], desc: 'Air de plage garanti' },
      { id: 'roseor', name: 'Rose d’or', price: 42, stages: ['✨', '🌿', '🌹'], desc: 'Fleur rare des champions' },
      { id: 'arbreetoiles', name: 'Arbre à étoiles', price: 45, stages: ['🌰', '🌳', '🌟'], desc: 'Le trésor du jardin !' }
    ],
    decors: [
      { id: 'fontaine', name: 'Fontaine', price: 35, emoji: '⛲', desc: 'Fraîche et chantante' },
      { id: 'banc', name: 'Banc fleuri', price: 25, emoji: '🪑', desc: 'Pour lire un livre' },
      { id: 'nichoir', name: 'Cabane oiseaux', price: 22, emoji: '🏡', desc: 'Les oiseaux adorent' },
      { id: 'moulin', name: 'Moulin joyeux', price: 40, emoji: '🎡', desc: 'Tourne avec le vent' },
      { id: 'tente', name: 'Tente d’été', price: 32, emoji: '⛺', desc: 'Parfaite pour camper' },
      { id: 'chateau_sable', name: 'Château sable', price: 38, emoji: '🏰', desc: 'Souvenir de la plage' },
      { id: 'parasol', name: 'Parasol', price: 28, emoji: '🏖️', desc: 'De l’ombre au soleil' },
      { id: 'fusée_jouet', name: 'Fusée déco', price: 50, emoji: '🚀', desc: 'Vers les étoiles !' }
    ],
    companions: [
      { id: 'papillon', name: 'Papillon', price: 20, emoji: '🦋', sound: 'Flap flap ! Quel beau jardin !' },
      { id: 'herisson', name: 'Hérisson', price: 28, emoji: '🦔', sound: 'Bonjour ! J’adore les fraises.' },
      { id: 'chaton', name: 'Chaton', price: 35, emoji: '🐱', sound: 'Miaou ! Tu joues super bien.' },
      { id: 'lapin', name: 'Lapin', price: 30, emoji: '🐰', sound: 'Coucou ! On arrose les fleurs ?' },
      { id: 'flamant', name: 'Flamant rose', price: 42, emoji: '🦩', sound: 'Quel bel été ensoleillé !' },
      { id: 'hibou', name: 'Hibou sage', price: 45, emoji: '🦉', sound: 'Hou hou ! Quelle belle mémoire !' },
      { id: 'renardeau', name: 'Renardeau', price: 48, emoji: '🦊', sound: 'C’est le petit cousin d’Adilou !' },
      { id: 'dragon', name: 'Petit Dragon', price: 55, emoji: '🐉', sound: 'Wouah ! Tu es un grand champion !' },
      { id: 'licorne', name: 'Licorne', price: 65, emoji: '🦄', sound: 'Magique ! Tu as bien travaillé !' }
    ]
  },

  HOLIDAY_DAYS: [
    { day: 1, emoji: '🎒', title: 'Départ en vacances', desc: 'Valise prête !' },
    { day: 2, emoji: '🏖️', title: 'Cap sur la plage', desc: 'Châteaux de sable' },
    { day: 3, emoji: '🌲', title: 'Balade en forêt', desc: 'Petits explorateurs' },
    { day: 4, emoji: '🍦', title: 'Pause gourmande', desc: 'Glace aux fraises' },
    { day: 5, emoji: '⛵', title: 'Sortie en bateau', desc: 'Cap vers le large' },
    { day: 6, emoji: '🦋', title: 'Chasse aux insectes', desc: 'Dans le grand pré' },
    { day: 7, emoji: '🎉', title: 'Mi-parcours !', desc: 'Déjà 1 semaine !' },
    { day: 8, emoji: '🏔️', title: 'Escapade montagne', desc: 'Air pur et sommets' },
    { day: 9, emoji: '🔭', title: 'Nuit des étoiles', desc: 'Tête dans la galaxie' },
    { day: 10, emoji: '🎨', title: 'Journée des artistes', desc: 'Couleurs et pinceaux' },
    { day: 11, emoji: '🏰', title: 'Château mystère', desc: 'Chevaliers et dragons' },
    { day: 12, emoji: '🍉', title: 'Grand pique-nique', desc: 'Rires sous le soleil' },
    { day: 13, emoji: '🎪', title: 'Grande kermesse', desc: 'Jeux et ballons' },
    { day: 14, emoji: '👑', title: 'Grand Champion !', desc: '2 semaines réussies !' }
  ],

  STICKERS: [
    { id: 'premier_pas', name: 'Premier Pas', emoji: '🎉', desc: 'Termine ta 1re aventure' },
    { id: 'amateur_mots', name: 'Ami des Mots', emoji: '📚', desc: 'Termine 1 session Français' },
    { id: 'as_nombres', name: 'As des Nombres', emoji: '🔢', desc: 'Termine 1 session Maths' },
    { id: 'curieux_nature', name: 'Explorateur Nature', emoji: '🌍', desc: 'Termine 1 session Découverte' },
    { id: 'genie_malice', name: 'Esprit Malicieux', emoji: '🧠', desc: 'Termine 1 session Logique' },
    { id: 'score_parfait', name: 'Sans Faute !', emoji: '💎', desc: 'Obtiens 3 étoiles dans une session' },
    { id: 'graine_plantee', name: 'Main Verte', emoji: '🌱', desc: 'Plante ta 1re graine au jardin' },
    { id: 'fleur_eclot', name: 'Fleur Épanouie', emoji: '🌻', desc: 'Fais grandir une plante au maximum' },
    { id: 'compagnon_jardin', name: 'Meilleur Ami', emoji: '🦋', desc: 'Accueille un compagnon au jardin' },
    { id: 'decor_jardin', name: 'Architecte', emoji: '⛲', desc: 'Ajoute une décoration au jardin' },
    { id: 'pop_ballons', name: 'Chasseur d’Étoiles', emoji: '🎈', desc: 'Marque 100 pts à Attrape-Étoiles' },
    { id: 'super_ballons', name: 'Roi des Nuages', emoji: '👑', desc: 'Marque 250 pts à Attrape-Étoiles' },
    { id: 'artiste_en_herbe', name: 'Petit Picasso', emoji: '🎨', desc: 'Ouvre l’Atelier de Peinture' },
    { id: 'musicien', name: 'Virtuose', emoji: '🎵', desc: 'Joue une note sur le Xylophone' },
    { id: 'trois_aventures', name: 'Aventurier', emoji: '🧭', desc: 'Termine 3 aventures' },
    { id: 'cinq_aventures', name: 'Voyageur', emoji: '🚀', desc: 'Termine 5 aventures' },
    { id: 'dix_aventures', name: 'Héros d’Été', emoji: '🦸', desc: 'Termine 10 aventures' },
    { id: 'collection_etoiles_10', name: 'Pluie d’Étoiles', emoji: '🌟', desc: 'Gagne 10 étoiles au total' },
    { id: 'collection_etoiles_25', name: 'Constellation', emoji: '✨', desc: 'Gagne 25 étoiles au total' },
    { id: 'collection_soleils_100', name: 'Grand Soleil', emoji: '☀️', desc: 'Possède 100 soleils' },
    { id: 'multi_monde', name: 'Touche-à-Tout', emoji: '🌈', desc: 'Essaie les 4 maisons du village' },
    { id: 'maternelle_star', name: 'Bébé Génie', emoji: '🐣', desc: 'Termine une session PS, MS ou GS' },
    { id: 'cycle2_star', name: 'Champion Lecteur', emoji: '🐬', desc: 'Termine une session CP, CE1 ou CE2' },
    { id: 'cycle3_star', name: 'Grand Savant', emoji: '🦉', desc: 'Termine une session CM1 ou CM2' },
    { id: 'vacances_3j', name: '3 Jours de Soleil', emoji: '🏕️', desc: 'Complète 3 jours du parcours' },
    { id: 'vacances_7j', name: '1 Semaine Top !', emoji: '🏖️', desc: 'Complète 7 jours du parcours' },
    { id: 'vacances_14j', name: 'Maître des Vacances', emoji: '🏅', desc: 'Complète les 14 jours !' },
    { id: 'etoiles_50', name: 'Super Galaxie', emoji: '🌠', desc: 'Gagne 50 étoiles au total' },
    { id: 'etoiles_100', name: 'Légende d’Adilou', emoji: '🏆', desc: 'Gagne 100 étoiles au total' },
    { id: 'super_lecteur', name: 'Super Lecteur', emoji: '📖', desc: '5 sessions en Français' },
    { id: 'roi_calcul', name: 'Roi du Calcul', emoji: '🧮', desc: '5 sessions en Maths' },
    { id: 'savant_monde', name: 'Curieux du Monde', emoji: '🗺️', desc: '5 sessions en Découverte' },
    { id: 'maitre_memory', name: 'As de la Logique', emoji: '🧩', desc: '5 sessions en Logique' },
    { id: 'grand_jardinier', name: 'Grand Jardinier', emoji: '🌺', desc: 'Pose 4 éléments au jardin' },
    { id: 'vingt_aventures', name: 'Globe-Trotter', emoji: '✈️', desc: 'Termine 20 aventures' },
    { id: 'collectionneur', name: 'Collectionneur', emoji: '🎁', desc: 'Débloque 15 autocollants' }
  ],

  MASCOT_LINES: {
    welcome: [
      'Coucou {name} ! Où veux-tu aller aujourd’hui ?',
      'Super de te revoir {name} ! Choisis une maison pour gagner des étoiles !',
      'Coucou {name} ! C’est les vacances en {levelName} ! On s’amuse et on apprend ensemble ?'
    ],
    correct: [
      'Bravo ! Tu as trouvé !',
      'Génial ! Quel champion !',
      'Ouiiii ! Bien joué !',
      'Fantastique ! Continue comme ça !',
      'Superbe réponse !'
    ],
    retry: [
      'Pas tout à fait ! Regarde mon indice et réessaie.',
      'Oups, presque ! Tu peux y arriver, essaie encore !',
      'Courage ! Je te donne un petit coup de pouce.'
    ]
  },

  getLevel(id) {
    return this.LEVELS.find(l => l.id === id) || this.LEVELS[0];
  },

  getSubject(id) {
    return this.SUBJECTS.find(s => s.id === id) || this.SUBJECTS[0];
  },

  getAvatar(id) {
    return this.AVATARS.find(a => a.id === id) || this.AVATARS[0];
  },

  getGardenItem(itemId) {
    for (const cat of ['seeds', 'decors', 'companions']) {
      const found = this.GARDEN_CATALOG[cat].find(i => i.id === itemId);
      if (found) return Object.assign({ category: cat }, found);
    }
    return null;
  }
};
