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
      hint: extra.hint || 'Prends le temps de bien analyser la phrase ou la question.',
      explanation: extra.explanation || `Bravo ! La bonne réponse est : ${ansVal}.`
    }, extra);
  }

  function makeMem(key, tag, prompt, pairs, cols = 4) {
    return {
      key, type: 'memory', tag, prompt, cols, pairs,
      hint: 'Mémorise bien la place de chaque carte !',
      explanation: 'Super mémoire ! Toutes les paires sont trouvées !'
    };
  }

  function bankCM1(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Complète : « ___ livre est passionnant. »', 'Ce', ['Se'], 'Homophones'],
        ['Complète : « Il ___ lave les mains. »', 'se', ['ce'], 'Homophones'],
        ['Complète : « ___ chiens aboient fort. »', 'Ces', ['Ses'], 'Homophones'],
        ['Complète : « Elle range ___ cahiers. »', 'ses', ['ces'], 'Homophones'],
        ['Complète : « Tu préfères du lait ___ du jus ? »', 'ou', ['où'], 'Homophones'],
        ['Complète : « La ville ___ je suis né. »', 'où', ['ou'], 'Homophones'],
        ['Complète : « Mes cousins ___ un chien. »', 'ont', ['on'], 'Homophones'],
        ['Complète : « ___ part bientôt ! »', 'On', ['Ont'], 'Homophones'],
        ['Complète : « Range ___ bureau. »', 'ton', ['t’ont'], 'Homophones'],
        ['Complète : « Il porte ___ sac à dos. »', 'son', ['sont'], 'Homophones'],
        ['Dans « L’enfant lit un roman », quelle est la fonction de « un roman » ?', 'COD', ['Sujet', 'Verbe'], 'Fonctions'],
        ['Dans « Ce matin, il pleut », « Ce matin » est un…', 'CC de temps', ['CC de lieu', 'COD'], 'Fonctions'],
        ['Dans « Elle court dans le parc », « dans le parc » est un…', 'CC de lieu', ['CC de temps', 'Sujet'], 'Fonctions'],
        ['Dans « Les élèves écoutent attentivement », « attentivement » est un…', 'Adverbe / CC de manière', ['COD', 'Sujet'], 'Fonctions'],
        ['Que signifie le préfixe « im- / in- » dans « impossible » ?', 'Le contraire (pas)', ['Encore', 'Petit'], 'Préfixes'],
        ['Que signifie le suffixe « -ette » dans « maisonnette » ?', 'Petit', ['Grand', 'Contraire'], 'Suffixes'],
        ['Quelle expression est au sens figuré ?', 'Avoir la tête dans les nuages', ['Regarder les nuages', 'Marcher dans la rue'], 'Sens figuré'],
        ['Quel est le synonyme de « effrayé » ?', 'épouvanté', ['calme', 'amuse'], 'Vocabulaire'],
        ['Quel est le contraire de « généreux » ?', 'avare', ['gentil', 'partageur'], 'Vocabulaire'],
        ['Accorde : « Les nuages gris ___ le soleil. »', 'cachent', ['cache', 'caches'], 'Accord S-V'],
        ['Accorde : « Ma sœur et moi ___ au tennis. »', 'jouons', ['joue', 'jouent'], 'Accord S-V'],
        ['Quel est le pluriel de « un travail » ?', 'des travaux', ['des travails', 'des travailx'], 'Pluriel'],
        ['Quel est le pluriel de « un festival » ?', 'des festivals', ['des festivaux', 'des festivalx'], 'Pluriel'],
        ['Dans « La mer est calme », quel est le verbe d’état ?', 'est', ['mer', 'calme'], 'Grammaire']
      ];
      qs.forEach(([p, ok, dist, tag], i) => out.push(makeChoice(`bcm1_fr_${i}`, tag, p, ok, dist)));
    } else if (subject === 'maths') {
      const probs = [
        ['Un car transporte 45 élèves. Combien d’élèves dans 4 cars ?', '180', ''],
        ['Un stade contient 250 places par tribune. Combien dans 4 tribunes ?', '1000', ''],
        ['Tu achètes 3 bandes dessinées à 9 € l’une. Combien paies-tu ?', '27', '€'],
        ['72 billes sont partagées entre 8 enfants. Combien par enfant ?', '9', ''],
        ['Un cycliste roule 18 km par jour pendant 5 jours. Combien de km ?', '90', 'km'],
        ['Une bouteille contient 1,5 L d’eau. Combien de centilitres ?', '150', 'cL'],
        ['Un match dure 90 minutes. Combien cela fait-il ? (réponds en min pour 2 matchs)', '180', 'min'],
        ['Un livre coûte 12,50 € et un carnet 2,50 €. Quel est le total ?', '15', '€'],
        ['Un carré a un périmètre de 36 cm. Quelle est la longueur d’un côté ?', '9', 'cm'],
        ['Un rectangle mesure 12 cm sur 5 cm. Quel est son périmètre ?', '34', 'cm']
      ];
      probs.forEach(([p, ans, u], i) => out.push({ key: `bcm1_prob_${i}`, type: 'input_num', tag: 'Problème', prompt: p, unit: u, answer: ans, hint: 'Fais un petit schéma ou calcule par étape.', explanation: `Exact ! C’est ${ans}${u ? ' ' + u : ''}.` }));
      const geos = [
        ['Un angle qui mesure moins de 90° est un angle…', 'aigu', ['droit', 'obtus']],
        ['Un angle qui mesure exactement 90° est un angle…', 'droit', ['aigu', 'plat']],
        ['Un angle qui mesure plus de 90° (et moins de 180°) est…', 'obtus', ['aigu', 'droit']],
        ['Un triangle qui a 3 côtés égaux est…', 'équilatéral', ['rectangle', 'isocèle']],
        ['Un triangle qui a 2 côtés égaux est…', 'isocèle', ['équilatéral', 'quelconque']],
        ['Le diamètre d’un cercle est égal au… du rayon.', 'double', ['quart', 'triple']]
      ];
      geos.forEach(([p, ok, dist], i) => out.push(makeChoice(`bcm1_geo_${i}`, 'Géométrie', p, ok, dist)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quelle chaîne de montagnes sépare la France et l’Espagne ?', 'Les Pyrénées', ['Les Alpes', 'Le Jura'], 'Géo'],
        ['Quel fleuve traverse Bordeaux ?', 'La Garonne', ['La Seine', 'Le Rhin'], 'Géo'],
        ['Quel fleuve sépare une partie de la France et de l’Allemagne ?', 'Le Rhin', ['La Loire', 'Le Rhône'], 'Géo'],
        ['Quelle est la plus grande ville de Provence au bord de la Méditerranée ?', 'Marseille', ['Lille', 'Nantes'], 'Géo'],
        ['Quelle grande ville est surnommée la « ville rose » ?', 'Toulouse', ['Lyon', 'Strasbourg'], 'Géo'],
        ['Quel massif montagneux est célèbre pour ses anciens volcans ?', 'Le Massif central', ['Les Alpes', 'Les Pyrénées'], 'Géo'],
        ['En quelle année Jules César a-t-il vaincu Vercingétorix à Alésia ?', '52 av. J.-C.', ['1789', '1515'], 'Histoire'],
        ['Qui a été couronné empereur en l’an 800 ?', 'Charlemagne', ['Louis XIV', 'Clovis'], 'Histoire'],
        ['Qui était le célèbre roi des Francs baptisé à Reims ?', 'Clovis', ['Napoléon', 'François Ier'], 'Histoire'],
        ['Quelle célèbre héroïne a aidé à libérer Orléans au Moyen Âge ?', 'Jeanne d’Arc', ['Marie Curie', 'Aliénor'], 'Histoire'],
        ['Quel grand navigateur a découvert l’Amérique en 1492 ?', 'Christophe Colomb', ['Neil Armstrong', 'Pasteur'], 'Histoire'],
        ['Quel organe produit l’énergie en digérant les aliments ?', 'L’estomac et l’intestin', ['Les poumons', 'Les reins'], 'Sciences'],
        ['Combien de temps la Terre met-elle pour tourner sur elle-même ?', '24 heures (1 jour)', ['365 jours', '1 mois'], 'Sciences'],
        ['Combien de temps la Lune met-elle pour faire le tour de la Terre ?', 'Environ 28 jours', ['24 heures', '1 an'], 'Sciences'],
        ['De quoi a besoin une plante verte pour fabriquer sa nourriture ?', 'Lumière, eau et CO₂', ['Obscurité totale', 'Plastique'], 'Sciences'],
        ['Quelle énergie vient du soleil ?', 'L’énergie solaire', ['L’énergie fossile', 'Le charbon'], 'Sciences'],
        ['Quel animal est un insecte (6 pattes) ?', 'La fourmi', ['L’araignée', 'Le crabe'], 'Sciences'],
        ['Dans quelle direction se lève toujours le Soleil ?', 'À l’Est', ['À l’Ouest', 'Au Sud'], 'Sciences'],
        ['Quel est le chef-lieu de la Bretagne ?', 'Rennes', ['Bordeaux', 'Nice'], 'Géo'],
        ['Quelle grande région possède le Mont-Saint-Michel ?', 'La Normandie', ['La Corse', 'L’Alsace'], 'Géo']
      ];
      qs.forEach(([p, ok, dist, tag], i) => out.push(makeChoice(`bcm1_dec_${i}`, tag, p, ok, dist)));
    } else if (subject === 'logique') {
      const decks = [
        ['Fractions & Décimaux', [['1/2', '0,5'], ['1/4', '0,25'], ['3/4', '0,75'], ['1/5', '0,2']]],
        ['Fleuves de France', [['Paris', 'Seine'], ['Lyon', 'Rhône'], ['Bordeaux', 'Garonne'], ['Nantes', 'Loire']]],
        ['Histoire', [['Alésia', '52 av. J.-C.'], ['Charlemagne', '800'], ['Amérique', '1492'], ['Révolution', '1789']]],
        ['Anglais vacances', [['Sun', 'Soleil'], ['Sea', 'Mer'], ['Beach', 'Plage'], ['Boat', 'Bateau']]],
        ['Unités', [['1 km', '1000 m'], ['1 kg', '1000 g'], ['1 L', '100 cL'], ['1 h', '60 min']]],
        ['Synonymes', [['Effrayé', 'Apeuré'], ['Courageux', 'Brave'], ['Joli', 'Charmant'], ['Rire', 'Pouffer']]],
        ['Contraires', [['Généreux', 'Avare'], ['Ancien', 'Moderne'], ['Visible', 'Invisible'], ['Exact', 'Faux']]]
      ];
      decks.forEach(([n, pairs], i) => {
        out.push(makeMem(`bcm1_mem_${i}`, `Mémory ${n}`, `Associe les 4 paires : ${n} !`,
          pairs.map(([a, b]) => ({ a: { text: a }, b: { text: b } })), 4));
      });
    }
    return out;
  }

  function bankCM2(subject) {
    const out = [];
    if (subject === 'francais') {
      const qs = [
        ['Complète : « ___ un beau film ! »', 'C’est', ['S’est'], 'Homophones'],
        ['Complète : « Il ___ trompé de chemin. »', 's’est', ['c’est'], 'Homophones'],
        ['Complète : « Pose le livre ___ sur la table. »', 'là', ['la', 'l’a'], 'Homophones'],
        ['Complète : « Il ___ lu tout entier. »', 'l’a', ['la', 'là'], 'Homophones'],
        ['Complète : « J’aime le chocolat ___ pas la réglisse. »', 'mais', ['mes', 'met'], 'Homophones'],
        ['Complète : « Où sont ___ chaussures ? »', 'mes', ['mais', 'm’est'], 'Homophones'],
        ['Complète : « Ils rangent ___ affaires. »', 'leurs', ['leur'], 'Homophones'],
        ['Complète : « Je ___ prête mon crayon. »', 'leur', ['leurs'], 'Homophones'],
        ['Complète : « ___ les élèves sont arrivés. »', 'Tous', ['Tout'], 'Homophones'],
        ['Complète : « ___ est prêt pour le départ. »', 'Tout', ['Tous'], 'Homophones'],
        ['Dans « Ce gâteau est délicieux », quelle est la fonction de « délicieux » ?', 'Attribut du sujet', ['COD', 'COI'], 'Analyse'],
        ['Dans « La robe de Julie », « de Julie » est un…', 'Complément du nom', ['COD', 'Attribut'], 'Analyse'],
        ['Dans « Elle parle à son professeur », « à son professeur » est un…', 'COI', ['COD', 'Sujet'], 'Analyse'],
        ['Dans « Il travaille pour réussir », « pour réussir » est un…', 'CC de but', ['CC de lieu', 'COD'], 'Analyse'],
        ['Dans « Il frissonne de froid », « de froid » est un…', 'CC de cause', ['CC de temps', 'COI'], 'Analyse'],
        ['Dans « Le vent souffle fort », « fort » est…', 'CC de manière', ['Sujet', 'COD'], 'Analyse'],
        ['Accorde : « Les lettres que j’ai ___ hier. » (écrire)', 'écrites', ['écrit', 'écrits'], 'Participe passé'],
        ['Accorde : « Elle s’est ___ vite. » (réveiller)', 'réveillée', ['réveillé', 'réveillés'], 'Participe passé'],
        ['Accorde : « Les filles sont ___ en randonnée. » (aller)', 'allées', ['allé', 'allés'], 'Participe passé'],
        ['Quel est le registre de langue de « une bagnole » ?', 'Familier', ['Courant', 'Soutenu'], 'Registres'],
        ['Quel est le registre de langue de « un véhicule » / « une demeure » ?', 'Soutenu', ['Familier', 'Courant'], 'Registres'],
        ['Quel est le synonyme de « minutieux » ?', 'soigneux', ['négligent', 'brusque'], 'Vocabulaire'],
        ['Quel est le contraire de « augmenter » ?', 'diminuer', ['accroître', 'élever'], 'Vocabulaire'],
        ['Quelle phrase est à la forme négative ?', 'Je n’ai rien vu.', ['J’ai tout vu.', 'As-tu vu ?'], 'Formes'],
        ['Quel est le type de « Range ta chambre ! » ?', 'Impératif', ['Interrogatif', 'Exclamatif'], 'Types'],
        ['Dans « Les pommes, je les ai mangées », le COD est…', 'les (placé avant)', ['je', 'pommes'], 'Analyse'],
        ['Quel mot est un adverbe ?', 'doucement', ['douce', 'douceur'], 'Classes'],
        ['Quel mot est une préposition ?', 'avec', ['courir', 'maison'], 'Classes'],
        ['Quel mot est une conjonction de coordination ?', 'mais', ['bleu', 'table'], 'Classes'],
        ['Quelle phrase contient une métaphore ?', 'Ce lion est le roi de la savane.', ['Il court vite comme un lièvre.', 'Le chat dort.'], 'Style'],
        ['Quelle phrase contient une comparaison ?', 'Elle nage comme un poisson.', ['Le soleil est un roi d’or.', 'Il pleut.'], 'Style']
      ];
      qs.forEach(([p, ok, dist, tag], i) => out.push(makeChoice(`bcm2_fr_${i}`, tag, p, ok, dist)));
    } else if (subject === 'maths') {
      const probs = [
        ['4 croissants coûtent 6 €. Combien coûtent 6 croissants ?', '9', '€'],
        ['Une voiture parcourt 90 km en 1 heure. Quelle distance en 2 h 30 ?', '225', 'km'],
        ['Un t-shirt coûte 20 €. Il est soldé à −25 %. Quel est son nouveau prix ?', '15', '€'],
        ['Un vélo coûte 200 €. On fait une réduction de 10 %. Combien coûte-t-il ?', '180', '€'],
        ['Un terrain rectangulaire mesure 20 m par 15 m. Quelle est son aire ?', '300', 'm²'],
        ['Un gâteau pour 4 personnes demande 200 g de farine. Combien pour 6 personnes ?', '300', 'g'],
        ['Un train part à 9 h 40 et arrive à 11 h 10. Combien de minutes dure le voyage ?', '90', 'min'],
        ['On partage 150 € équitablement entre 6 gagnants. Combien chacun ?', '25', '€'],
        ['Un sac pèse 2,5 kg. Combien pèsent 4 sacs identiques ?', '10', 'kg'],
        ['Un aquarium contient 60 L. Il est rempli aux 3/4. Combien de litres ?', '45', 'L'],
        ['5 billets de musée coûtent 35 €. Combien coûtent 8 billets ?', '56', '€'],
        ['Une piste fait 400 m. Combien de tours faut-il pour courir 2 km ?', '5', 'tours'],
        ['Dans une classe de 24 élèves, 50 % font du sport. Combien d’élèves ?', '12', ''],
        ['Un livre a 120 pages. Tu en as lu 25 %. Combien de pages lues ?', '30', '']
      ];
      probs.forEach(([p, ans, u], i) => out.push({
        key: `bcm2_prob_${i}`, type: 'input_num', tag: 'Problème', prompt: p, unit: u, answer: ans,
        hint: 'Passe par l’unité ou cherche le pourcentage / la fraction correspondante.',
        explanation: `Bravo ! La réponse est ${ans}${u ? ' ' + u : ''}.`
      }));
      const geos = [
        ['Combien mesure la somme des 3 angles d’un triangle ?', '180°', ['90°', '360°']],
        ['Deux droites qui ne se coupent jamais sont…', 'parallèles', ['perpendiculaires', 'sécantes']],
        ['Deux droites qui se coupent en angle droit sont…', 'perpendiculaires', ['parallèles', 'courbes']],
        ['Un triangle avec un angle droit est un triangle…', 'rectangle', ['équilatéral', 'obtusangle']],
        ['Un angle plat mesure exactement…', '180°', ['90°', '360°']],
        ['Un polygone à 8 côtés est un…', 'octogone', ['hexagone', 'pentagone']],
        ['Combien d’arêtes a un cube ?', '12 arêtes', ['6 arêtes', '8 arêtes']],
        ['Combien de sommets a une pyramide à base carrée ?', '5 sommets', ['4 sommets', '8 sommets']]
      ];
      geos.forEach(([p, ok, dist], i) => out.push(makeChoice(`bcm2_geo_${i}`, 'Géométrie', p, ok, dist)));
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quelle est la capitale de l’Allemagne ?', 'Berlin', ['Munich', 'Vienne'], 'Europe'],
        ['Quelle est la capitale du Portugal ?', 'Lisbonne', ['Porto', 'Madrid'], 'Europe'],
        ['Quelle est la capitale des Pays-Bas ?', 'Amsterdam', ['Bruxelles', 'Zurich'], 'Europe'],
        ['Quelle est la capitale de la Grèce ?', 'Athènes', ['Rome', 'Sofia'], 'Europe'],
        ['Quelle est la capitale de la Suède ?', 'Stockholm', ['Oslo', 'Helsinki'], 'Europe'],
        ['Quelle est la capitale de la Pologne ?', 'Varsovie', ['Prague', 'Budapest'], 'Europe'],
        ['Quelle est la capitale de l’Irlande ?', 'Dublin', ['Londres', 'Édimbourg'], 'Europe'],
        ['Quelle est la capitale de l’Autriche ?', 'Vienne', ['Berlin', 'Berne'], 'Europe'],
        ['En quelle année François Ier a-t-il remporté la bataille de Marignan ?', '1515', ['1789', '1914'], 'Histoire'],
        ['Qui a pris le pouvoir après la Révolution et est devenu empereur en 1804 ?', 'Napoléon Bonaparte', ['Louis XVI', 'Charlemagne'], 'Histoire'],
        ['En quelle année a débuté la Première Guerre mondiale ?', '1914', ['1939', '1870'], 'Histoire'],
        ['En quelle année s’est terminée la Seconde Guerre mondiale ?', '1945', ['1918', '1968'], 'Histoire'],
        ['Qui a découvert le vaccin contre la rage ?', 'Louis Pasteur', ['Galilée', 'Newton'], 'Sciences'],
        ['Qui a été la première femme à recevoir un prix Nobel (radioactivité) ?', 'Marie Curie', ['Jeanne d’Arc', 'Rosa Parks'], 'Sciences'],
        ['Qui a inventé l’imprimerie en Europe au XVe siècle ?', 'Gutenberg', ['Léonard de Vinci', 'Edison'], 'Histoire'],
        ['Qui a peint la célèbre Joconde ?', 'Léonard de Vinci', ['Picasso', 'Monet'], 'Histoire'],
        ['Quel traité a aboli l’esclavage en France en 1848 ?', 'Le décret de Victor Schœlcher', ['La Déclaration de 1789', 'L’Édit de Nantes'], 'Histoire'],
        ['En quelle année l’Homme a-t-il marché sur la Lune pour la première fois ?', '1969', ['1945', '1999'], 'Histoire'],
        ['Quel est le plus grand désert chaud du monde ?', 'Le Sahara', ['L’Amazonie', 'Le Gobi'], 'Géo'],
        ['Quel est le plus long fleuve d’Afrique ?', 'Le Nil', ['L’Amazone', 'La Seine'], 'Géo'],
        ['Quel vaisseau sanguin transporte le sang du cœur vers les organes ?', 'Les artères', ['Les os', 'Les nerfs'], 'Sciences'],
        ['Quel système commande nos mouvements et nos cinq sens ?', 'Le système nerveux (cerveau)', ['Le système digestif', 'Le squelette'], 'Sciences'],
        ['Comment s’appelle l’énergie produite par les barrages d’eau ?', 'Hydroélectrique', ['Éolienne', 'Fossile'], 'Sciences'],
        ['Lequel est une énergie NON renouvelable ?', 'Le pétrole', ['Le vent', 'Le Soleil'], 'Sciences'],
        ['Comment appelle-t-on la lave lorsqu’elle est encore sous terre ?', 'Le magma', ['La vapeur', 'Le granit'], 'Sciences'],
        ['Quel phénomène produit une secousse brutale du sol ?', 'Un séisme', ['Une marée', 'Un arc-en-ciel'], 'Sciences'],
        ['Quelle phase de la Lune la rend entièrement ronde et lumineuse ?', 'La pleine Lune', ['La nouvelle Lune', 'Le croissant'], 'Sciences'],
        ['Dans un écosystème, les plantes vertes sont des…', 'Producteurs', ['Décomposeurs', 'Carnivores'], 'Sciences'],
        ['En informatique, que signifie le mot « bit » ?', '0 ou 1', ['Une couleur', 'Un clavier'], 'Numérique'],
        ['Quel continent est traversé par l’Amazonie ?', 'L’Amérique du Sud', ['L’Europe', 'L’Asie'], 'Géo'],
        ['Quelle ville française est le siège du Parlement européen ?', 'Strasbourg', ['Toulouse', 'Brest'], 'Europe'],
        ['Combien de pays environ composent l’Union européenne ?', '27 pays', ['10 pays', '50 pays'], 'Europe'],
        ['Quel monument célèbre se trouve à Pise en Italie ?', 'La tour penchée', ['Big Ben', 'L’Acropole'], 'Europe'],
        ['Quel pays est surnommé le « pays du Soleil-Levant » ?', 'Le Japon', ['Le Canada', 'L’Égypte'], 'Géo']
      ];
      qs.forEach(([p, ok, dist, tag], i) => out.push(makeChoice(`bcm2_dec_${i}`, tag, p, ok, dist)));
    } else if (subject === 'logique') {
      const riddles = [
        ['Je suis le carré de 9 (9 × 9). Qui suis-je ?', '81'],
        ['Je suis le carré de 11 (11 × 11). Qui suis-je ?', '121'],
        ['Je suis le résultat de 25 % de 200.', '50'],
        ['Je suis 3/4 de 100.', '75'],
        ['Je suis un nombre premier entre 14 et 18.', '17'],
        ['Je suis divisible par 5 et par 9 entre 40 et 50.', '45'],
        ['Je suis la moitié du triple de 20.', '30'],
        ['Un escargot monte 3 m le jour et glisse 1 m la nuit. À quelle hauteur est-il après 3 jours (2 nuits) ?', '7']
      ];
      riddles.forEach(([p, ans], i) => out.push({
        key: `bcm2_rid_${i}`, type: 'input_num', tag: 'Énigme', prompt: p, answer: ans,
        hint: 'Décompose l’énigme étape par étape.', explanation: `Bravo ! La réponse est ${ans}.`
      }));
      const decks = [
        ['Capitales (Nord)', [['Allemagne', 'Berlin'], ['Suède', 'Stockholm'], ['Irlande', 'Dublin'], ['Pays-Bas', 'Amsterdam']]],
        ['Capitales (Sud)', [['Grèce', 'Athènes'], ['Autriche', 'Vienne'], ['Pologne', 'Varsovie'], ['Portugal', 'Lisbonne']]],
        ['Dates d’Histoire', [['Marignan', '1515'], ['Révolution', '1789'], ['Fin 2e GM', '1945'], ['Lune', '1969']]],
        ['Fractions & %', [['1/2', '50 %'], ['1/4', '25 %'], ['3/4', '75 %'], ['1/10', '10 %']]],
        ['Formules', [['Aire carré', 'c × c'], ['Périm. carré', '4 × c'], ['Aire rect.', 'L × l'], ['Périm. rect.', '(L+l)×2']]],
        ['Inventeurs', [['Pasteur', 'Vaccin rage'], ['Curie', 'Radium'], ['Gutenberg', 'Imprimerie'], ['Vinci', 'La Joconde']]],
        ['Synonymes', [['Minutieux', 'Soigneux'], ['Vaste', 'Immense'], ['Étrange', 'Bizarre'], ['Brave', 'Vaillant']]],
        ['Contraires', [['Augmenter', 'Diminuer'], ['Apparaître', 'Disparaître'], ['Succès', 'Échec'], ['Calme', 'Agité']]],
        ['Anglais', [['Journey', 'Voyage'], ['Holiday', 'Vacances'], ['Mountain', 'Montagne'], ['Island', 'Île']]]
      ];
      decks.forEach(([n, pairs], i) => {
        out.push(makeMem(`bcm2_mem_${i}`, `Mémory ${n}`, `Associe les 4 paires : ${n} !`,
          pairs.map(([a, b]) => ({ a: { text: a }, b: { text: b } })), 4));
      });
    }
    return out;
  }

  window.Adilou.Content.BankCycle3 = {
    getPool(level, subject) {
      if (level === 'CM1') return bankCM1(subject);
      return bankCM2(subject);
    }
  };
})();
