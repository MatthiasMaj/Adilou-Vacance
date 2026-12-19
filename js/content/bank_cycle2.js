window.Adilou = window.Adilou || {};
window.Adilou.Content = window.Adilou.Content || {};

(function () {
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  function makeChoice(key, tag, prompt, answer, distractors, extra = {}) {
    const opts = shuffle([answer, ...distractors]).map(o =>
      typeof o === 'string' ? { label: o, value: o } : o
    );
    const ansVal = typeof answer === 'string' ? answer : answer.value;
    return Object.assign({
      key, type: 'choice', tag, prompt, options: opts, answer: ansVal,
      cols: opts.length === 4 ? 4 : opts.length === 2 ? 2 : 3,
      hint: extra.hint || 'Lis bien la question et réfléchis.',
      explanation: extra.explanation || `Bravo ! La bonne réponse est : ${ansVal}.`
    }, extra);
  }

  function makeMem(key, tag, prompt, pairs, cols = 4) {
    return {
      key, type: 'memory', tag, prompt, cols, pairs,
      hint: 'Retourne deux cartes pour trouver la paire correspondante.',
      explanation: 'Bravo ! Tu as tout retrouvé !'
    };
  }

  function bankCP(subject) {
    const out = [];
    if (subject === 'francais') {
      const words = [
        ['BATEAU', ['BA', 'TEAU'], '⛵'], ['LAPIN', ['LA', 'PIN'], '🐰'], ['CAROTTE', ['CA', 'ROTTE'], '🥕'],
        ['TOMATE', ['TO', 'MATE'], '🍅'], ['BANANE', ['BA', 'NANE'], '🍌'], ['CITRON', ['CI', 'TRON'], '🍋'],
        ['GIRAFE', ['GI', 'RAFE'], '🦒'], ['TORTUE', ['TOR', 'TUE'], '🐢'], ['SOLEIL', ['SO', 'LEIL'], '☀️'],
        ['FUSÉE', ['FU', 'SÉE'], '🚀'], ['CAMION', ['CA', 'MION'], '🚚'], ['BONBON', ['BON', 'BON'], '🍬'],
        ['COCHON', ['CO', 'CHON'], '🐷'], ['RENARD', ['RE', 'NARD'], '🦊'], ['NUAGE', ['NU', 'AGE'], '☁️'],
        ['BOUGIE', ['BOU', 'GIE'], '🕯️'], ['CADEAU', ['CA', 'DEAU'], '🎁'], ['GÂTEAU', ['GÂ', 'TEAU'], '🎂'],
        ['SAPIN', ['SA', 'PIN'], '🎄'], ['ROBINET', ['RO', 'BI', 'NET'], '🚰'], ['PAPILLON', ['PA', 'PIL', 'LON'], '🦋'],
        ['ANIMAL', ['A', 'NI', 'MAL'], '🐾'], ['CHOCOLAT', ['CHO', 'CO', 'LAT'], '🍫'], ['DOMINO', ['DO', 'MI', 'NO'], '🁢']
      ];
      words.forEach(([word, parts, e]) => {
        const extra = shuffle(['TU', 'RI', 'MA', 'LO', 'PO', 'NE', 'SI', 'VE'].filter(s => !parts.includes(s))).slice(0, 2);
        out.push({
          key: `bcp_bld_${word}`, type: 'build_word', tag: 'Syllabes',
          prompt: 'Assemble les syllabes pour former le mot !',
          visualHtml: `<div class="visual-big-emoji">${e}</div>`,
          targetParts: parts, tiles: shuffle([...parts, ...extra]), answer: word,
          hint: `Ce mot commence par « ${parts[0]} ».`, explanation: `Bravo ! C’est bien « ${word} ».`
        });
      });
      const sounds = [
        ['[ou]', 'Souris', ['Lapin', 'Bateau']], ['[ou]', 'Poule', ['Fleur', 'Chat']],
        ['[on]', 'Cochon', ['Moto', 'Pomme']], ['[on]', 'Pont', ['Vélo', 'Tigre']],
        ['[an]', 'Orange', ['Lune', 'Livre']], ['[an]', 'Banc', ['Tasse', 'Lit']],
        ['[in]', 'Lapin', ['Soleil', 'Mouton']], ['[in]', 'Sapin', ['Canard', 'Robe']],
        ['[oi]', 'Voiture', ['Arbre', 'Pomme']], ['[oi]', 'Étoile', ['Maison', 'Fleur']],
        ['[ch]', 'Cheval', ['Tortue', 'Banane']], ['[ch]', 'Chapeau', ['Lion', 'Radis']],
        ['[eau]', 'Bateau', ['Lapin', 'Chat']], ['[eau]', 'Cadeau', ['Souris', 'Lit']],
        ['[ai]', 'Maison', ['Mouton', 'Vélo']], ['[gn]', 'Montagne', ['Soleil', 'Ballon']],
        ['[ph]', 'Téléphone', ['Canard', 'Pomme']], ['[eu]', 'Fleur', ['Loup', 'Rat']],
        ['[oi]', 'Oiseau', ['Lune', 'Sapin']], ['[in]', 'Train', ['Bateau', 'Lit']]
      ];
      sounds.forEach(([snd, ok, dist], i) => {
        out.push(makeChoice(`bcp_snd_${i}`, 'Sons complexes', `Dans quel mot entend-on le son ${snd} ?`, ok, dist, {
          hint: 'Lis les trois mots doucement à voix haute.'
        }));
      });
      const articles = [
        ['___ soleil brille.', 'Le', ['La', 'Les']], ['___ lune est ronde.', 'La', ['Le', 'Les']],
        ['___ enfants jouent.', 'Les', ['Le', 'La']], ['___ pomme rouge.', 'Une', ['Un', 'Des']],
        ['___ vélo bleu.', 'Un', ['Une', 'Des']], ['___ étoiles dans le ciel.', 'Des', ['Un', 'Une']],
        ['___ maison est grande.', 'La', ['Le', 'Un']], ['___ bateaux avancent.', 'Les', ['La', 'Une']],
        ['___ lapin saute.', 'Un', ['Une', 'Des']], ['___ fraise est sucrée.', 'Une', ['Un', 'Les']],
        ['___ nuages blancs.', 'Des', ['Le', 'Une']], ['___ jardin fleuri.', 'Le', ['La', 'Des']]
      ];
      articles.forEach(([sent, ok, dist], i) => {
        out.push(makeChoice(`bcp_art_${i}`, 'Déterminants', `Complète : « ${sent} »`, ok, dist, {
          hint: 'Essaie chaque petit mot devant le nom.'
        }));
      });
    } else if (subject === 'maths') {
      const probs = [
        ['Léa a 4 billes et en gagne 5. Combien en a-t-elle ?', '9'],
        ['Lucas a 10 bonbons et en mange 3. Combien en reste-t-il ?', '7'],
        ['Il y a 6 oiseaux sur un arbre. 4 autres arrivent. Combien d’oiseaux ?', '10'],
        ['Emma cueille 7 fleurs puis 6 fleurs. Combien de fleurs ?', '13'],
        ['Dans un panier il y a 12 pommes. On en prend 4. Combien reste-t-il ?', '8'],
        ['Un pirate trouve 8 pièces d’or puis 7 autres. Combien de pièces ?', '15'],
        ['Sur la plage il y a 15 coquillages. Une vague en emporte 5. Combien ?', '10'],
        ['Paul a 9 images et sa sœur lui en donne 5. Combien d’images ?', '14'],
        ['Une poule a 6 poussins jaunes et 6 poussins noirs. Combien en tout ?', '12'],
        ['Maman achète 11 fraises. Tu en manges 6. Combien en reste-t-il ?', '5'],
        ['Il y a 8 voitures rouges et 3 voitures bleues. Combien de voitures ?', '11'],
        ['Tom a 14 crayons. Il en prête 4. Combien lui en reste-t-il ?', '10']
      ];
      probs.forEach(([p, ans], i) => {
        out.push({
          key: `bcp_prob_${i}`, type: 'input_num', tag: 'Petit problème',
          prompt: p, answer: ans, hint: 'Choisis si on ajoute (+) ou si on enlève (−).',
          explanation: `Bravo ! La bonne réponse est ${ans}.`
        });
      });
    } else if (subject === 'decouverte') {
      const qs = [
        ['Lequel est un être vivant ?', 'Un papillon', ['Une pierre', 'Un robot']],
        ['Lequel n’est PAS vivant ?', 'Une voiture', ['Un chat', 'Un chêne']],
        ['Quel sens utilise-t-on avec la peau ?', 'Le toucher', ['La vue', 'Le goût']],
        ['Quel sens utilise-t-on avec les yeux ?', 'La vue', ['L’odorat', 'L’ouïe']],
        ['Quel sens utilise-t-on avec les oreilles ?', 'L’ouïe', ['Le toucher', 'Le goût']],
        ['Quel animal est vivipare (ne pond pas d’œufs) ?', 'Le chat', ['La tortue', 'Le canard']],
        ['Quel animal est ovipare (pond des œufs) ?', 'La tortue', ['Le chien', 'La vache']],
        ['Combien y a-t-il de mois dans une année ?', '12 mois', ['7 mois', '20 mois']],
        ['Quel est le premier mois de l’année ?', 'Janvier', ['Septembre', 'Décembre']],
        ['Quel est le dernier mois de l’année ?', 'Décembre', ['Janvier', 'Juillet']],
        ['En quelle saison commence l’année scolaire ?', 'En septembre (fin d’été)', ['En janvier', 'En avril']],
        ['L’eau qui bout se transforme en…', 'Vapeur d’eau', ['Glace', 'Sable']],
        ['La glace qui fond redevient…', 'Liquide', ['Solide', 'Fumée']],
        ['Combien de fois par jour se brosse-t-on les dents ?', 'Au moins 2 fois', ['1 fois par semaine', 'Jamais']],
        ['Quel astre nous éclaire la nuit ?', 'La Lune', ['Le Soleil', 'Mars']],
        ['Quel astre nous chauffe le jour ?', 'Le Soleil', ['La Lune', 'Saturne']],
        ['Combien de doigts avons-nous sur les deux mains ?', '10 doigts', ['5 doigts', '12 doigts']],
        ['Quel animal fabrique un nid dans les arbres ?', 'L’oiseau', ['Le lapin', 'Le poisson']],
        ['Quel aliment vient de la poule ?', 'L’œuf', ['Le lait', 'Le miel']],
        ['Quel arbre garde ses aiguilles vertes en hiver ?', 'Le sapin', ['Le pommier', 'Le chêne']],
        ['Quand un feu tricolore est rouge, que fait-on ?', 'On s’arrête', ['On accélère', 'On tourne']],
        ['Combien de minutes dure une heure ?', '60 minutes', ['10 minutes', '100 minutes']],
        ['Quelle saison est la plus chaude ?', 'L’été', ['L’hiver', 'L’automne']],
        ['Le cheval mange de l’herbe, il est…', 'Herbivore', ['Carnivore', 'Piscivore']],
        ['Où jette-t-on une peau de banane au pique-nique ?', 'À la poubelle', ['Sur le chemin', 'Dans la rivière']]
      ];
      qs.forEach(([p, ok, dist], i) => out.push(makeChoice(`bcp_dec_${i}`, 'Découverte', p, ok, dist)));
    } else if (subject === 'logique') {
      const decks = [
        ['Additions 1-10', [['3+2', '5'], ['4+3', '7'], ['5+4', '9'], ['6+2', '8']]],
        ['Soustractions', [['6-2', '4'], ['9-3', '6'], ['10-5', '5'], ['7-4', '3']]],
        ['Doubles', [['1+1', '2'], ['3+3', '6'], ['5+5', '10'], ['6+6', '12']]],
        ['Mots & Images', [['MAISON', '🏠'], ['LUNE', '🌙'], ['FLEUR', '🌸'], ['TRAIN', '🚂']]],
        ['Chiffres & Lettres', [['1', 'UN'], ['2', 'DEUX'], ['3', 'TROIS'], ['4', 'QUATRE']]],
        ['Compléments à 10', [['9', '1'], ['8', '2'], ['7', '3'], ['6', '4']]],
        ['Contraires', [['Chaud', 'Froid'], ['Grand', 'Petit'], ['Rapide', 'Lent'], ['Plein', 'Vide']]]
      ];
      decks.forEach(([n, pairs], i) => {
        out.push(makeMem(`bcp_mem_${i}`, `Mémory ${n}`, `Associe les 4 paires : ${n} !`,
          pairs.map(([a, b]) => ({ a: { text: a }, b: { text: b } })), 4));
      });
    }
    return out;
  }

  function bankCE1(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Quel mot est un NOM ?', 'Jardin', ['Courir', 'Bleu'], 'Nom/Verbe/Adj'],
        ['Quel mot est un VERBE ?', 'Chanter', ['Table', 'Grand'], 'Nom/Verbe/Adj'],
        ['Quel mot est un ADJECTIF ?', 'Rapide', ['Voiture', 'Manger'], 'Nom/Verbe/Adj'],
        ['Dans « Le renard malin court », quel est le verbe ?', 'court', ['renard', 'malin'], 'Grammaire'],
        ['Dans « La grande maison », quel est l’adjectif ?', 'grande', ['La', 'maison'], 'Grammaire'],
        ['Dans « Les enfants rient », quel est le sujet ?', 'Les enfants', ['rient', 'Les'], 'Grammaire'],
        ['Quel est le pluriel de « un gâteau » ?', 'des gâteaux', ['des gâteaus', 'un gâteaux'], 'Pluriel'],
        ['Quel est le pluriel de « un journal » ?', 'des journaux', ['des journals', 'des journalx'], 'Pluriel'],
        ['Quel est le pluriel de « une souris » ?', 'des souris', ['des sourises', 'des sourix'], 'Pluriel'],
        ['Quel est le pluriel de « un château » ?', 'des châteaux', ['des châteaus', 'des châteauxs'], 'Pluriel'],
        ['Quel est le pluriel de « un bijou » ?', 'des bijoux', ['des bijous', 'des bijoues'], 'Pluriel'],
        ['Quel est le féminin de « un lion » ?', 'une lionne', ['une lione', 'une liona'], 'Genre'],
        ['Quel est le féminin de « un boulanger » ?', 'une boulangère', ['une boulangere', 'une boulange'], 'Genre'],
        ['Quel est le féminin de « un acteur » ?', 'une actrice', ['une acteuse', 'une acteure'], 'Genre'],
        ['Quel est le synonyme de « content » ?', 'joyeux', ['triste', 'fâché'], 'Vocabulaire'],
        ['Quel est le synonyme de « énorme » ?', 'gigantesque', ['minuscule', 'petit'], 'Vocabulaire'],
        ['Quel est le synonyme de « rapide » ?', 'vite', ['lent', 'calme'], 'Vocabulaire'],
        ['Quel est l’antonyme (contraire) de « monter » ?', 'descendre', ['grimper', 'voler'], 'Vocabulaire'],
        ['Quel est l’antonyme de « début » ?', 'fin', ['milieu', 'commencement'], 'Vocabulaire'],
        ['Quel est l’antonyme de « gagner » ?', 'perdre', ['trouver', 'réussir'], 'Vocabulaire'],
        ['Quel mot est placé EN PREMIER dans l’ordre alphabétique ?', 'Abricot', ['Banane', 'Cerise'], 'Alphabet'],
        ['Quel mot est placé EN DERNIER dans l’ordre alphabétique ?', 'Zèbre', ['Lapin', 'Tortue'], 'Alphabet'],
        ['Par quel signe finit une question ?', '?', ['.', '!'], 'Ponctuation'],
        ['Par quel signe commence toute phrase ?', 'Une majuscule', ['Un point', 'Une virgule'], 'Ponctuation'],
        ['Quelle écriture est correcte ?', 'une lampe', ['une lanpe', 'une lampp'], 'Orthographe'],
        ['Quelle écriture est correcte ?', 'une chambre', ['une chanbre', 'une chambr'], 'Orthographe'],
        ['Quelle écriture est correcte ?', 'un poisson', ['un poison (animal)', 'un poisone'], 'Orthographe'],
        ['Quelle écriture est correcte ?', 'un garçon', ['un garcon', 'un garsson'], 'Orthographe'],
        ['Quel est l’infinitif de « nous marchons » ?', 'marcher', ['marche', 'marché'], 'Verbes'],
        ['Quel est l’infinitif de « tu finis » ?', 'finir', ['fini', 'finissons'], 'Verbes'],
        ['Quel est l’infinitif de « ils vont » ?', 'aller', ['venir', 'avoir'], 'Verbes'],
        ['Quel mot est de la famille de « dent » ?', 'dentiste', ['danse', 'dedans'], 'Famille de mots'],
        ['Quel mot est de la famille de « fleur » ?', 'fleuriste', ['fleuve', 'flotte'], 'Famille de mots'],
        ['Quel mot appartient à la famille de « terre » ?', 'terrasse', ['tarte', 'tortue'], 'Famille de mots'],
        ['Dans « Demain, j’irai à la mer », la phrase est au…', 'Futur', ['Présent', 'Passé'], 'Temps'],
        ['Dans « Hier, nous avons joué », la phrase est au…', 'Passé', ['Présent', 'Futur'], 'Temps'],
        ['Dans « Maintenant, je lis », la phrase est au…', 'Présent', ['Passé', 'Futur'], 'Temps']
      ];
      qs.forEach(([p, ok, dist, tag], i) => out.push(makeChoice(`bce1_fr_${i}`, tag, p, ok, dist)));
    } else if (subject === 'maths') {
      const probs = [
        ['Une glace coûte 3 €. Combien coûtent 4 glaces ?', '12', '€'],
        ['Tu achètes un livre à 7 € et un stylo à 2 €. Combien paies-tu ?', '9', '€'],
        ['Tu as un billet de 20 € et tu dépenses 12 €. Combien te rend-on ?', '8', '€'],
        ['Dans une boîte il y a 5 biscuits. Combien de biscuits dans 6 boîtes ?', '30', ''],
        ['Léa ramasse 18 coquillages et Lucas en trouve 12. Combien en tout ?', '30', ''],
        ['Un bus transporte 25 enfants. 10 descendent. Combien en reste-t-il ?', '15', ''],
        ['4 amis se partagent équitablement 20 billes. Combien chacun ?', '5', ''],
        ['Un bouquet contient 10 fleurs. Combien de fleurs dans 7 bouquets ?', '70', ''],
        ['Un cahier coûte 4 €. Combien coûtent 5 cahiers ?', '20', '€'],
        ['Paul a 35 billes et en gagne 15. Combien en a-t-il ?', '50', ''],
        ['Un livre a 60 pages. Tu en as lu 25. Combien en reste-t-il ?', '35', ''],
        ['Dans un sac il y a 3 paquets de 10 bonbons. Combien de bonbons ?', '30', ''],
        ['Emma a 50 € et achète un jeu à 35 €. Combien lui reste-t-il ?', '15', '€'],
        ['Chaque vélo a 2 roues. Combien de roues pour 9 vélos ?', '18', '']
      ];
      probs.forEach(([p, ans, u], i) => {
        out.push({
          key: `bce1_prob_${i}`, type: 'input_num', tag: 'Problème',
          prompt: p, unit: u, answer: ans,
          hint: 'Repère les nombres et choisis la bonne opération (+, −, × ou partage).',
          explanation: `Bravo ! La réponse est ${ans}${u ? ' ' + u : ''}.`
        });
      });
      const geos = [
        ['Combien de côtés a un rectangle ?', '4', ['3', '5']],
        ['Combien de sommets a un carré ?', '4', ['3', '6']],
        ['Comment s’appelle un solide qui a 6 faces carrées ?', 'Un cube', ['Une boule', 'Un cylindre']],
        ['Combien de faces a un dé (cube) ?', '6 faces', ['4 faces', '8 faces']],
        ['Quel outil sert à vérifier un angle droit ?', 'L’équerre', ['Le compas', 'La gomme']],
        ['Quel outil sert à tracer un cercle ?', 'Le compas', ['L’équerre', 'Le rapporteur']]
      ];
      geos.forEach(([p, ok, dist], i) => out.push(makeChoice(`bce1_geo_${i}`, 'Géométrie', p, ok, dist)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quel mois vient après mars ?', 'Avril', ['Février', 'Mai']],
        ['Quel mois vient après août ?', 'Septembre', ['Juillet', 'Octobre']],
        ['Combien de jours compte le mois de janvier ?', '31 jours', ['28 jours', '30 jours']],
        ['Quel mois compte 28 ou 29 jours ?', 'Février', ['Juin', 'Avril']],
        ['Un animal qui mange de tout (plantes et viande) est…', 'Omnivore', ['Herbivore', 'Carnivore']],
        ['L’ours et le sanglier sont…', 'Omnivores', ['Carnivores', 'Piscivores']],
        ['Combien de dents de lait environ un enfant a-t-il ?', '20 dents', ['5 dents', '100 dents']],
        ['À quoi sert le squelette ?', 'À soutenir le corps', ['À digérer', 'À voir']],
        ['Vers où pointe l’aiguille rouge d’une boussole ?', 'Vers le Nord', ['Vers le Sud', 'Vers l’Ouest']],
        ['Le Soleil se lève le matin à…', 'L’Est', ['L’Ouest', 'Le Nord']],
        ['Le Soleil se couche le soir à…', 'L’Ouest', ['L’Est', 'Le Sud']],
        ['Comment appelle-t-on l’océan à l’ouest de la France ?', 'L’océan Atlantique', ['La mer Noire', 'L’océan Indien']],
        ['Quelle mer borde le sud-est de la France ?', 'La mer Méditerranée', ['La mer Rouge', 'L’océan Arctique']],
        ['Lequel est une source d’électricité dangereuse à la maison ?', 'La prise électrique', ['Une pile AA', 'Un livre']],
        ['Quelle matière laisse passer l’électricité (conductrice) ?', 'Le métal (fer, cuivre)', ['Le bois sec', 'Le plastique']],
        ['Combien de saisons dans une année ?', '4 saisons', ['3 saisons', '6 saisons']],
        ['Combien de jours dans une année normale ?', '365 jours', ['100 jours', '500 jours']],
        ['Dans une chaîne alimentaire, que mange le lapin ?', 'Des plantes', ['Des renards', 'Des aigles']],
        ['Qui fabrique des feuilles vertes grâce à la lumière ?', 'Les plantes', ['Les cailloux', 'Les chiens']],
        ['L’eau de pluie tombe des…', 'Nuages', ['Volcans', 'Rivières']],
        ['Quel est le fleuve qui traverse Lyon ?', 'Le Rhône', ['La Seine', 'La Garonne']],
        ['Quelle est la plus haute montagne de France ?', 'Le mont Blanc', ['La tour Eiffel', 'Les Vosges']],
        ['Quel animal change de couleur ou pond ses œufs dans l’eau ?', 'La grenouille', ['Le chat', 'Le cheval']],
        ['Comment s’appelle la planète où nous vivons ?', 'La Terre', ['Mars', 'Vénus']],
        ['De quel pays Paris est-elle la capitale ?', 'La France', ['L’Espagne', 'L’Italie']]
      ];
      qs.forEach(([p, ok, dist], i) => out.push(makeChoice(`bce1_dec_${i}`, 'Découverte', p, ok, dist)));
    } else if (subject === 'logique') {
      const riddles = [
        ['Je suis entre 19 et 21. Qui suis-je ?', '20'], ['Je suis le double de 8. Qui suis-je ?', '16'],
        ['Je suis la moitié de 30. Qui suis-je ?', '15'], ['Je suis 10 de plus que 45. Qui suis-je ?', '55'],
        ['Je suis 5 de moins que 30. Qui suis-je ?', '25'], ['Je suis le résultat de 3 × 5. Qui suis-je ?', '15'],
        ['Je suis le double de 12. Qui suis-je ?', '24'], ['Je suis le plus grand nombre à 2 chiffres.', '99'],
        ['Je suis le plus petit nombre à 2 chiffres.', '10'], ['J’ai 4 dizaines et 7 unités. Qui suis-je ?', '47']
      ];
      riddles.forEach(([p, ans], i) => {
        out.push({ key: `bce1_rid_${i}`, type: 'input_num', tag: 'Énigme', prompt: p, answer: ans, hint: 'Lis chaque mot avec attention.', explanation: `Bravo ! C’était ${ans}.` });
      });
      const decks = [
        ['Tables ×3', [['3×2', '6'], ['3×4', '12'], ['3×5', '15'], ['3×6', '18']]],
        ['Tables ×5', [['5×3', '15'], ['5×5', '25'], ['5×6', '30'], ['5×8', '40']]],
        ['Doubles & Moitiés', [['Double 6', '12'], ['Double 9', '18'], ['Moitié 20', '10'], ['Moitié 16', '8']]],
        ['Contraires', [['Grand', 'Petit'], ['Début', 'Fin'], ['Monter', 'Descendre'], ['Jour', 'Nuit']]],
        ['Synonymes', [['Content', 'Joyeux'], ['Énorme', 'Géant'], ['Rapide', 'Vite'], ['Maison', 'Foyer']]],
        ['Masc / Fém', [['Lion', 'Lionne'], ['Chat', 'Chatte'], ['Chien', 'Chienne'], ['Loup', 'Louve']]],
        ['Compléments à 100', [['40', '60'], ['30', '70'], ['20', '80'], ['50', '50']]]
      ];
      decks.forEach(([n, pairs], i) => {
        out.push(makeMem(`bce1_mem_${i}`, `Mémory ${n}`, `Associe les 4 paires : ${n} !`,
          pairs.map(([a, b]) => ({ a: { text: a }, b: { text: b } })), 4));
      });
    }
    return out;
  }

  function bankCE2(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Dans « Un grand arbre vert », quel mot est le nom noyau ?', 'arbre', ['grand', 'vert'], 'GN'],
        ['Accorde : « Des chats ___ » (noir)', 'noirs', ['noir', 'noire'], 'Accord GN'],
        ['Accorde : « Une fleur ___ » (blanc)', 'blanche', ['blanc', 'blanches'], 'Accord GN'],
        ['Accorde : « Des robes ___ » (joli)', 'jolies', ['joli', 'jolie'], 'Accord GN'],
        ['Complète : « Il ___ un vélo neuf. »', 'a', ['à', 'as'], 'Homophones'],
        ['Complète : « Je vais ___ l’école. »', 'à', ['a', 'as'], 'Homophones'],
        ['Complète : « Mon ami ___ très drôle. »', 'est', ['et', 'es'], 'Homophones'],
        ['Complète : « Une pomme ___ une poire. »', 'et', ['est', 'es'], 'Homophones'],
        ['Quel est le synonyme de « magnifique » ?', 'splendide', ['affreux', 'banal'], 'Vocabulaire'],
        ['Quel est le contraire de « courageux » ?', 'peureux', ['brave', 'vaillant'], 'Vocabulaire'],
        ['Quel mot est un verbe du 1er groupe ?', 'Chanter', ['Finir', 'Prendre'], 'Verbes'],
        ['Quel mot est un verbe du 2e groupe ?', 'Finir', ['Jouer', 'Partir'], 'Verbes'],
        ['Quel est le préfixe dans « refaire » ?', 're-', ['faire', '-re'], 'Formation'],
        ['Que signifie le préfixe « re- » ?', 'Encore / à nouveau', ['Jamais', 'Sans'], 'Formation'],
        ['Dans « Les oiseaux volent haut », quel est le sujet ?', 'Les oiseaux', ['volent', 'haut'], 'Grammaire'],
        ['Quelle phrase est interrogative ?', 'Où vas-tu ?', ['Je vais bien.', 'Quel beau ciel !'], 'Types'],
        ['Quelle phrase est exclamative ?', 'Quelle surprise !', ['Ferme la porte.', 'Tu viens ?'], 'Types'],
        ['Quelle écriture est correcte ?', 'un éléphant', ['un éléfant', 'un éléphans'], 'Orthographe'],
        ['Quelle écriture est correcte ?', 'un oiseau', ['un oiso', 'un oiseux'], 'Orthographe'],
        ['Quelle écriture est correcte ?', 'une girafe', ['une giraphe', 'une jirafe'], 'Orthographe'],
        ['Quel est le pluriel de « un caillou » ?', 'des cailloux', ['des caillous', 'des caillouxes'], 'Pluriel'],
        ['Quel est le pluriel de « un nez » ?', 'des nez', ['des nezs', 'des nés'], 'Pluriel'],
        ['Quel est le féminin de « gentil » ?', 'gentille', ['gentile', 'gentie'], 'Genre'],
        ['Quel mot est de la famille de « lait » ?', 'laitier', ['laideur', 'lettre'], 'Famille']
      ];
      qs.forEach(([p, ok, dist, tag], i) => out.push(makeChoice(`bce2_fr_${i}`, tag, p, ok, dist)));
    } else if (subject === 'maths') {
      const probs = [
        ['Un carton contient 8 livres. Combien de livres dans 7 cartons ?', '56', ''],
        ['Un cinéma vend 120 billets le matin et 180 l’après-midi. Combien au total ?', '300', ''],
        ['Un coureur parcourt 4 tours de 250 m. Quelle distance totale (en m) ?', '1000', 'm'],
        ['Une tablette coûte 6 €. Combien coûtent 9 tablettes ?', '54', '€'],
        ['Maman avait 100 €. Elle dépense 45 €. Combien lui reste-t-il ?', '55', '€'],
        ['6 enfants se partagent équitablement 48 cartes. Combien chacun ?', '8', ''],
        ['Quel est le triple de 15 ?', '45', ''],
        ['Quel est le quadruple de 25 ?', '100', ''],
        ['Un train part à 14 h 00 et arrive à 16 h 30. Combien de minutes dure le trajet ?', '150', 'min'],
        ['Dans un verger il y a 9 rangées de 6 pommiers. Combien d’arbres ?', '54', '']
      ];
      probs.forEach(([p, ans, u], i) => {
        out.push({ key: `bce2_prob_${i}`, type: 'input_num', tag: 'Problème', prompt: p, unit: u, answer: ans, hint: 'Identifie les données utiles et fais l’opération.', explanation: `Bravo ! C’est ${ans}${u ? ' ' + u : ''}.` });
      });
    } else if (subject === 'decouverte') {
      const qs = [
        ['Combien de planètes tournent autour du Soleil ?', '8 planètes', ['5 planètes', '12 planètes']],
        ['Quelle est la plus grande planète du système solaire ?', 'Jupiter', ['Mars', 'Mercure']],
        ['Quelle planète est célèbre pour ses grands anneaux ?', 'Saturne', ['Vénus', 'Terre']],
        ['Quelle planète est surnommée l’Étoile du berger ?', 'Vénus', ['Mars', 'Neptune']],
        ['Quelle est la planète la plus éloignée du Soleil ?', 'Neptune', ['Saturne', 'Terre']],
        ['Comment appelle-t-on les grandes étendues d’eau salée entre les continents ?', 'Les océans', ['Les fleuves', 'Les lacs']],
        ['Quel est le plus grand océan du monde ?', 'L’océan Pacifique', ['L’océan Atlantique', 'L’océan Arctique']],
        ['Quel continent se trouve au sud de l’Europe ?', 'L’Afrique', ['L’Asie', 'L’Amérique du Nord']],
        ['Sur quel continent est située la France ?', 'L’Europe', ['L’Afrique', 'L’Océanie']],
        ['Dans quel pays vit-on avec les kangourous ?', 'L’Australie', ['Le Canada', 'Le Brésil']],
        ['Quelle période historique est celle des châteaux forts ?', 'Le Moyen Âge', ['La Préhistoire', 'L’Antiquité']],
        ['Quelle période historique est celle des hommes préhistoriques ?', 'La Préhistoire', ['Le Moyen Âge', 'Le XXe siècle']],
        ['Dans quelle grotte trouve-t-on de célèbres peintures préhistoriques en France ?', 'Lascaux', ['Le Louvre', 'Versailles']],
        ['Combien de minutes y a-t-il dans 2 heures ?', '120 minutes', ['60 minutes', '200 minutes']],
        ['Quel organe nous permet de respirer ?', 'Les poumons', ['L’estomac', 'Le foie']],
        ['Quel gaz respirons-nous pour vivre ?', 'L’oxygène', ['Le plastique', 'La vapeur']],
        ['Quel est le nom du continent le plus froid au pôle Sud ?', 'L’Antarctique', ['L’Europe', 'L’Afrique']],
        ['Quelle est la capitale de la Belgique ?', 'Bruxelles', ['Paris', 'Londres']],
        ['Quelle est la capitale du Royaume-Uni ?', 'Londres', ['Rome', 'Madrid']],
        ['Comment s’appelle l’eau qui tombe en pluie, neige ou grêle ?', 'Les précipitations', ['L’évaporation', 'La fusion']]
      ];
      qs.forEach(([p, ok, dist], i) => out.push(makeChoice(`bce2_dec_${i}`, 'Sciences & Monde', p, ok, dist)));
    } else if (subject === 'logique') {
      const riddles = [
        ['Je suis le résultat de 7 × 8.', '56'], ['Je suis le résultat de 9 × 6.', '54'],
        ['Je suis la moitié de 100.', '50'], ['Je suis le double de 35.', '70'],
        ['Je suis le triple de 20.', '60'], ['J’ai 3 centaines, 4 dizaines et 2 unités.', '342'],
        ['Je suis 100 de plus que 450.', '550'], ['Je suis 25 de moins que 100.', '75']
      ];
      riddles.forEach(([p, ans], i) => out.push({ key: `bce2_rid_${i}`, type: 'input_num', tag: 'Énigme', prompt: p, answer: ans, hint: 'Fais le calcul étape par étape.', explanation: `Bravo ! C’était ${ans}.` }));
      const decks = [
        ['Tables ×6', [['6×3', '18'], ['6×4', '24'], ['6×6', '36'], ['6×8', '48']]],
        ['Tables ×7', [['7×3', '21'], ['7×5', '35'], ['7×7', '49'], ['7×8', '56']]],
        ['Tables ×9', [['9×2', '18'], ['9×4', '36'], ['9×6', '54'], ['9×9', '81']]],
        ['Pays & Capitales', [['France', 'Paris'], ['Belgique', 'Bruxelles'], ['Espagne', 'Madrid'], ['Italie', 'Rome']]],
        ['Synonymes', [['Magnifique', 'Splendide'], ['Rapide', 'Veloce'], ['Content', 'Heureux'], ['Calme', 'Paisible']]],
        ['Contraires', [['Lumineux', 'Sombre'], ['Courageux', 'Peureux'], ['Fort', 'Faible'], ['Lourd', 'Léger']]],
        ['Polygones', [['Triangle', '3 côtés'], ['Carré', '4 côtés'], ['Pentagone', '5 côtés'], ['Hexagone', '6 côtés']]]
      ];
      decks.forEach(([n, pairs], i) => {
        out.push(makeMem(`bce2_mem_${i}`, `Mémory ${n}`, `Associe les 4 paires : ${n} !`,
          pairs.map(([a, b]) => ({ a: { text: a }, b: { text: b } })), 4));
      });
    }
    return out;
  }

  window.Adilou.Content.BankCycle2 = {
    getPool(level, subject) {
      if (level === 'CP') return bankCP(subject);
      if (level === 'CE1') return bankCE1(subject);
      return bankCE2(subject);
    }
  };
})();
