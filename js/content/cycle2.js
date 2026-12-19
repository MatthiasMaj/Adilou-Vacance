window.Adilou = window.Adilou || {};
window.Adilou.Content = window.Adilou.Content || {};

(function () {
  const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const shuffle = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  const pickUnique = (arr, n) => shuffle(arr).slice(0, Math.min(n, arr.length));

  function genCP(subject) {
    const SVG = window.Adilou.SVG;
    const pool = [];

    if (subject === 'francais') {
      const words = [
        { word: 'MOUTON', parts: ['MOU', 'TON'], emoji: '🐑' },
        { word: 'MAISON', parts: ['MAI', 'SON'], emoji: '🏠' },
        { word: 'CHAPEAU', parts: ['CHA', 'PEAU'], emoji: '👒' },
        { word: 'BALLON', parts: ['BAL', 'LON'], emoji: '🎈' },
        { word: 'POISSON', parts: ['POIS', 'SON'], emoji: '🐟' },
        { word: 'CANARD', parts: ['CA', 'NARD'], emoji: '🦆' }
      ];
      pickUnique(words, 4).forEach(w => {
        const extra = pickUnique(['TA', 'LI', 'FOU', 'RE', 'NO', 'PI'].filter(s => !w.parts.includes(s)), 2);
        pool.push({
          key: `cp_bld_${w.word}`,
          type: 'build_word',
          tag: 'Syllabes',
          prompt: 'Assemble les syllabes pour former le mot !',
          visualHtml: `<div class="visual-big-emoji">${w.emoji}</div>`,
          targetParts: w.parts,
          tiles: shuffle([...w.parts, ...extra]),
          answer: w.word,
          hint: `Ce mot commence par la syllabe « ${w.parts[0]} ».`,
          explanation: `Bravo ! Tu as écrit « ${w.word} ».`
        });
      });

      const sounds = [
        { q: 'Dans quel mot entend-on le son [ou] ?', a: 'Loup', opts: ['Loup', 'Lapin', 'Bateau'] },
        { q: 'Dans quel mot entend-on le son [on] ?', a: 'Ballon', opts: ['Ballon', 'Soleil', 'Fleur'] },
        { q: 'Dans quel mot entend-on le son [ch] ?', a: 'Chat', opts: ['Chat', 'Pomme', 'Vélo'] },
        { q: 'Dans quel mot entend-on le son [oi] ?', a: 'Poisson', opts: ['Poisson', 'Maison', 'Moto'] },
        { q: 'Dans quel mot entend-on le son [an] ?', a: 'Maman', opts: ['Maman', 'Lune', 'Robot'] }
      ];
      sounds.forEach((s, i) => {
        pool.push({
          key: `cp_snd_${i}`,
          type: 'choice',
          tag: 'Sons complexes',
          prompt: s.q,
          options: shuffle(s.opts).map(o => ({ label: o, value: o })),
          answer: s.a,
          cols: 3,
          hint: 'Prononce chaque mot à voix haute !',
          explanation: `Exact ! On entend bien ce son dans « ${s.a} ».`
        });
      });
    } else if (subject === 'maths') {
      // Additions / subtractions to 20
      for (let i = 0; i < 3; i++) {
        const a = 4 + Math.floor(Math.random() * 9);
        const b = 2 + Math.floor(Math.random() * (19 - a));
        const ans = a + b;
        pool.push({
          key: `cp_add_${a}_${b}`,
          type: 'input_num',
          tag: 'Calcul mental',
          prompt: 'Calcule cette addition !',
          visualHtml: `<div class="visual-equation">${a} + ${b} = ?</div>`,
          answer: String(ans),
          hint: `Pars de ${Math.max(a, b)} et avance de ${Math.min(a, b)} !`,
          explanation: `Oui ! ${a} + ${b} = ${ans}.`
        });
      }
      const subs = [[12, 4], [15, 5], [10, 3], [14, 6]];
      const [sa, sb] = rand(subs);
      pool.push({
        key: `cp_sub_${sa}_${sb}`,
        type: 'input_num',
        tag: 'Soustraction',
        prompt: 'Calcule cette soustraction !',
        visualHtml: `<div class="visual-equation">${sa} − ${sb} = ?</div>`,
        answer: String(sa - sb),
        hint: `Pars de ${sa} et recule de ${sb}.`,
        explanation: `Bravo ! ${sa} − ${sb} = ${sa - sb}.`
      });

      // Base-10 tens and ones
      const b10 = [23, 34, 17, 42];
      const num = rand(b10);
      const t = Math.floor(num / 10);
      const o = num % 10;
      const dist = pickUnique([num - 10, num + 10, o * 10 + t, num + 1].filter(x => x > 0 && x !== num), 3);
      pool.push({
        key: `cp_b10_${num}`,
        type: 'choice',
        tag: 'Dizaines & unités',
        prompt: 'Quel nombre est représenté par ces barres (dizaines) et ces cubes (unités) ?',
        visualHtml: SVG.renderBaseTen(t, o),
        options: shuffle([num, ...dist]).map(x => ({ label: String(x), value: String(x) })),
        answer: String(num),
        cols: 4,
        hint: `Compte les grandes barres de 10 (${t}) et les petits cubes (${o}).`,
        explanation: `${t} dizaines et ${o} unités font ${num} !`
      });

      // Clock full hour
      const hr = 2 + Math.floor(Math.random() * 9);
      const hOpts = shuffle([hr, (hr + 2) % 12 || 12, (hr + 4) % 12 || 12]);
      pool.push({
        key: `cp_clk_${hr}`,
        type: 'choice',
        tag: 'Lire l’heure',
        prompt: 'Quelle heure est-il sur cette horloge ?',
        visualHtml: SVG.renderClock(hr, 0, 152),
        options: hOpts.map(h => ({ label: `${h} h 00`, value: String(h) })),
        answer: String(hr),
        cols: 3,
        hint: 'Regarde la petite aiguille rouge (les heures) !',
        explanation: `Il est bien ${hr} heures pile !`
      });
    } else if (subject === 'decouverte') {
      const qs = [
        { q: 'Lequel est un être vivant ?', e: '🌱', a: 'Un arbre', opts: ['Un arbre', 'Un caillou', 'Une chaise'] },
        { q: 'Avec quel sens sent-on le parfum d’une fleur ?', e: '🌸', a: 'L’odorat', opts: ['L’odorat', 'L’ouïe', 'La vue'] },
        { q: 'Combien y a-t-il de jours dans une semaine ?', e: '📅', a: '7 jours', opts: ['7 jours', '5 jours', '10 jours'] },
        { q: 'Quel animal pond des œufs ?', e: '🥚', a: 'La poule', opts: ['La poule', 'Le chat', 'Le lapin'] },
        { q: 'Qu’est-ce qui est liquide ?', e: '💧', a: 'L’eau', opts: ['L’eau', 'Un stylo', 'Un cahier'] },
        { q: 'En hiver, l’eau très froide se transforme en…', e: '❄️', a: 'Glace', opts: ['Glace', 'Sable', 'Bois'] }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `cp_dec_${i}`,
          type: 'choice',
          tag: 'Le vivant & le temps',
          prompt: item.q,
          visualHtml: `<div class="visual-big-emoji">${item.e}</div>`,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: 'Pense à ce que tu connais dans la nature.',
          explanation: `Super ! La bonne réponse est : ${item.a}.`
        });
      });
    } else {
      const seqs = [
        { seq: ['2', '4', '6', '8'], ans: '10', choices: ['9', '10', '11'] },
        { seq: ['5', '10', '15', '20'], ans: '25', choices: ['21', '25', '30'] },
        { seq: ['12', '10', '8', '6'], ans: '4', choices: ['2', '4', '5'] },
        { seq: ['1', '3', '5', '7'], ans: '9', choices: ['8', '9', '10'] }
      ];
      seqs.forEach((s, i) => {
        pool.push({
          key: `cp_seq_${i}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Quel nombre complète la suite ?',
          sequence: [...s.seq, '?'],
          options: shuffle(s.choices).map(c => ({ label: c, value: c })),
          answer: s.ans,
          cols: 3,
          hint: 'Calcule de combien on avance ou on recule à chaque saut.',
          explanation: `Génial ! Le nombre suivant est ${s.ans}.`
        });
      });
      pool.push({
        key: 'cp_mem_1',
        type: 'memory',
        tag: 'Mémory Calcul',
        prompt: 'Associe chaque addition à son résultat !',
        cols: 4,
        pairs: [
          { a: { text: '2 + 3' }, b: { text: '5', big: true } },
          { a: { text: '4 + 4' }, b: { text: '8', big: true } },
          { a: { text: '5 + 5' }, b: { text: '10', big: true } },
          { a: { text: '6 + 1' }, b: { text: '7', big: true } }
        ],
        hint: 'Calcule le résultat de chaque addition pour trouver sa paire.',
        explanation: 'Champion du calcul et de la mémoire !'
      });
    }

    return pool;
  }

  function genCE1(subject) {
    const SVG = window.Adilou.SVG;
    const pool = [];

    if (subject === 'francais') {
      const qs = [
        { q: 'Dans « Le petit chat dort », quel mot est le VERBE ?', a: 'dort', opts: ['chat', 'dort', 'petit'], tag: 'Grammaire', h: 'Le verbe indique ce que fait le chat.' },
        { q: 'Dans « Une jolie fleur », quel mot est le NOM ?', a: 'fleur', opts: ['Une', 'jolie', 'fleur'], tag: 'Grammaire', h: 'On peut mettre « la » ou « une » devant le nom.' },
        { q: 'Quel est le pluriel de « un cheval » ?', a: 'des chevaux', opts: ['des chevals', 'des chevaux', 'des chevales'], tag: 'Pluriel', h: 'Les noms en -al font souvent -aux.' },
        { q: 'Complète : « Nous ___ à la plage. » (verbe aller)', a: 'allons', opts: ['allez', 'allons', 'vais'], tag: 'Conjugaison', h: 'Avec « nous », le verbe se termine par -ons.' },
        { q: 'Complète : « Tu ___ un livre. » (verbe avoir)', a: 'as', opts: ['as', 'a', 'ai'], tag: 'Conjugaison', h: 'Avec « tu », on met un « s ».' },
        { q: 'Quel mot est au féminin ?', a: 'la tortue', opts: ['le lion', 'la tortue', 'un chat'], tag: 'Genre', h: 'On dit « la » ou « une » devant un nom féminin.' },
        { q: 'Complète : « Ils ___ gentils. » (verbe être)', a: 'sont', opts: ['est', 'sont', 'sommes'], tag: 'Conjugaison', h: 'Avec « ils », on utilise « sont ».' }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `ce1_fr_${i}`,
          type: 'choice',
          tag: item.tag,
          prompt: item.q,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: item.h,
          explanation: `Bravo ! La bonne réponse est : « ${item.a} ».`
        });
      });
    } else if (subject === 'maths') {
      // Multiplication tables x2, x3, x4, x5
      const tables = [2, 3, 4, 5];
      for (let i = 0; i < 2; i++) {
        const a = rand(tables);
        const b = 2 + Math.floor(Math.random() * 8);
        pool.push({
          key: `ce1_mul_${a}_${b}`,
          type: 'input_num',
          tag: 'Multiplication',
          prompt: 'Calcule ce produit !',
          visualHtml: `<div class="visual-equation">${a} × ${b} = ?</div>`,
          answer: String(a * b),
          hint: `C’est comme additionner ${b} fois le nombre ${a}.`,
          explanation: `Parfait ! ${a} × ${b} = ${a * b}.`
        });
      }
      // Mental math to 100
      const mPairs = [[34, 20], [45, 15], [60, 25], [27, 13]];
      const [ma, mb] = rand(mPairs);
      pool.push({
        key: `ce1_add_${ma}_${mb}`,
        type: 'input_num',
        tag: 'Calcul mental',
        prompt: 'Calcule de tête !',
        visualHtml: `<div class="visual-equation">${ma} + ${mb} = ?</div>`,
        answer: String(ma + mb),
        hint: `Ajoute d’abord les dizaines, puis les unités.`,
        explanation: `Exact ! ${ma} + ${mb} = ${ma + mb}.`
      });
      // Half hour clock
      const hr = 1 + Math.floor(Math.random() * 10);
      pool.push({
        key: `ce1_clk_${hr}`,
        type: 'choice',
        tag: 'Lire l’heure',
        prompt: 'Quelle heure affiche cette horloge ?',
        visualHtml: SVG.renderClock(hr, 30, 152),
        options: shuffle([
          { label: `${hr} h 30`, value: 'ok' },
          { label: `${hr} h 00`, value: 'w1' },
          { label: `${hr + 1} h 30`, value: 'w2' }
        ]),
        answer: 'ok',
        cols: 3,
        hint: 'Quand la grande aiguille bleue est sur le 6, il est « et demie » (30 min).',
        explanation: `Bravo ! Il est ${hr} h 30.`
      });
      // Geometry polygons
      pool.push({
        key: 'ce1_geo_1',
        type: 'choice',
        tag: 'Géométrie',
        prompt: 'Combien de côtés possède un triangle ?',
        visualHtml: SVG.renderShape('triangle', '#22c55e', 110),
        options: shuffle(['3', '4', '5']).map(n => ({ label: `${n} côtés`, value: n })),
        answer: '3',
        cols: 3,
        hint: 'Regarde le mot « tri-angle » et compte les côtés.',
        explanation: 'Un triangle a 3 côtés et 3 sommets.'
      });
      pool.push({
        key: 'ce1_geo_2',
        type: 'choice',
        tag: 'Géométrie',
        prompt: 'Le carré a 4 côtés égaux et 4 angles…',
        visualHtml: SVG.renderShape('square', '#3b82f6', 100),
        options: shuffle(['droits', 'ronds', 'pointus']).map(o => ({ label: o, value: o })),
        answer: 'droits',
        cols: 3,
        hint: 'Comme le coin d’une feuille ou d’une équerre !',
        explanation: 'Oui ! Un carré a 4 angles droits.'
      });
    } else if (subject === 'decouverte') {
      const qs = [
        { q: 'Combien y a-t-il de mois dans une année ?', e: '🗓️', a: '12 mois', opts: ['12 mois', '10 mois', '6 mois'] },
        { q: 'Un animal qui ne mange que des plantes est…', e: '🐄', a: 'herbivore', opts: ['herbivore', 'carnivore', 'piscivore'] },
        { q: 'Quel mois se trouve juste après juin ?', e: '☀️', a: 'Juillet', opts: ['Juillet', 'Mai', 'Septembre'] },
        { q: 'Dans quel sens tourne la Terre autour du Soleil ?', e: '🌍', a: 'En 1 an (365 jours)', opts: ['En 1 an (365 jours)', 'En 1 semaine', 'En 1 heure'] },
        { q: 'Lequel est un carnivore ?', e: '🐾', a: 'Le lion', opts: ['Le lion', 'La vache', 'Le lapin'] },
        { q: 'Quel instrument montre le Nord ?', e: '🧭', a: 'La boussole', opts: ['La boussole', 'La règle', 'Le thermomètre'] }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `ce1_dec_${i}`,
          type: 'choice',
          tag: 'Temps & Monde',
          prompt: item.q,
          visualHtml: `<div class="visual-big-emoji">${item.e}</div>`,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: 'Réfléchis bien aux indices dans la question.',
          explanation: `Bravo ! C’est bien : ${item.a}.`
        });
      });
    } else {
      const seqs = [
        { seq: ['10', '20', '30', '40'], ans: '50', choices: ['45', '50', '60'] },
        { seq: ['3', '6', '9', '12'], ans: '15', choices: ['14', '15', '18'] },
        { seq: ['100', '90', '80', '70'], ans: '60', choices: ['50', '60', '65'] },
        { seq: ['4', '8', '12', '16'], ans: '20', choices: ['18', '20', '24'] }
      ];
      seqs.forEach((s, i) => {
        pool.push({
          key: `ce1_seq_${i}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Trouve le nombre suivant !',
          sequence: [...s.seq, '?'],
          options: shuffle(s.choices).map(c => ({ label: c, value: c })),
          answer: s.ans,
          cols: 3,
          hint: 'Observe la différence entre deux nombres voisins.',
          explanation: `Génial ! C’était bien ${s.ans}.`
        });
      });
      pool.push({
        key: 'ce1_mem_1',
        type: 'memory',
        tag: 'Mémory Tables',
        prompt: 'Associe chaque multiplication à son résultat !',
        cols: 4,
        pairs: [
          { a: { text: '2 × 4' }, b: { text: '8', big: true } },
          { a: { text: '3 × 3' }, b: { text: '9', big: true } },
          { a: { text: '5 × 4' }, b: { text: '20', big: true } },
          { a: { text: '2 × 7' }, b: { text: '14', big: true } }
        ],
        hint: 'Retrouve chaque calcul avec sa réponse.',
        explanation: 'Bravo ! Tu maîtrises les tables et le mémory !'
      });
    }

    return pool;
  }

  function genCE2(subject) {
    const SVG = window.Adilou.SVG;
    const pool = [];

    if (subject === 'francais') {
      const qs = [
        { q: 'Dans « Un chien rapide court », quel mot est l’ADJECTIF ?', a: 'rapide', opts: ['chien', 'rapide', 'court'], tag: 'Nature des mots', h: 'L’adjectif dit comment est le chien.' },
        { q: 'Complète au futur : « Demain, nous ___ au parc. » (jouer)', a: 'jouerons', opts: ['jouons', 'jouerons', 'jouaient'], tag: 'Futur', h: 'Au futur avec « nous », on garde l’infinitif + ons.' },
        { q: 'Quelle écriture est correcte ?', a: 'un garçon', opts: ['un garcon', 'un garçon', 'un garsson'], tag: 'Orthographe', h: 'Devant « o », le c prend une cédille pour faire [s].' },
        { q: 'Devant m, b ou p, le « n » devient presque toujours…', a: 'un m', opts: ['un m', 'un s', 'un t'], tag: 'Orthographe', h: 'Pense à « chambre », « lampe », « emmener ».' },
        { q: 'Dans « Les enfants rient », quel est le sujet ?', a: 'Les enfants', opts: ['Les enfants', 'rient', 'enfants'], tag: 'Grammaire', h: 'Pose la question : qui est-ce qui rit ?' },
        { q: 'Quel mot est à l’imparfait ?', a: 'il chantait', opts: ['il chante', 'il chantait', 'il chantera'], tag: 'Conjugaison', h: 'L’imparfait se termine par -ais, -ait, -ions…' },
        { q: 'Quel est l’antonyme (contraire) de « lumineux » ?', a: 'sombre', opts: ['clair', 'sombre', 'brillant'], tag: 'Vocabulaire', h: 'Cherche le mot qui veut dire le contraire.' }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `ce2_fr_${i}`,
          type: 'choice',
          tag: item.tag,
          prompt: item.q,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: item.h,
          explanation: `Bravo ! C’est bien « ${item.a} ».`
        });
      });
    } else if (subject === 'maths') {
      // Tables x2..x9
      for (let i = 0; i < 2; i++) {
        const a = 3 + Math.floor(Math.random() * 7);
        const b = 3 + Math.floor(Math.random() * 7);
        pool.push({
          key: `ce2_mul_${a}_${b}`,
          type: 'input_num',
          tag: 'Tables ×2 à ×9',
          prompt: 'Calcule rapidement !',
          visualHtml: `<div class="visual-equation">${a} × ${b} = ?</div>`,
          answer: String(a * b),
          hint: `Si tu connais ${a} × ${b - 1}, ajoute encore ${a}.`,
          explanation: `Parfait ! ${a} × ${b} = ${a * b}.`
        });
      }
      // Perimeter of square
      const side = 4 + Math.floor(Math.random() * 6);
      pool.push({
        key: `ce2_perim_sq_${side}`,
        type: 'input_num',
        tag: 'Périmètre',
        prompt: 'Quel est le périmètre de ce carré ?',
        visualHtml: SVG.renderGeometryFigure('square', side, side, 'cm'),
        unit: 'cm',
        answer: String(side * 4),
        hint: 'Un carré a 4 côtés de la même longueur : côté × 4.',
        explanation: `Bravo ! ${side} × 4 = ${side * 4} cm.`
      });
      // Perimeter of rectangle
      const rw = 6 + Math.floor(Math.random() * 5);
      const rh = 3 + Math.floor(Math.random() * 3);
      pool.push({
        key: `ce2_perim_rec_${rw}_${rh}`,
        type: 'input_num',
        tag: 'Périmètre',
        prompt: 'Quel est le périmètre de ce rectangle ?',
        visualHtml: SVG.renderGeometryFigure('rect', rw, rh, 'cm'),
        unit: 'cm',
        answer: String(2 * (rw + rh)),
        hint: 'Additionne les 4 côtés : longueur + largeur + longueur + largeur.',
        explanation: `Exact ! (${rw} + ${rh}) × 2 = ${2 * (rw + rh)} cm.`
      });
      // Addition to 1000
      pool.push({
        key: 'ce2_big_add',
        type: 'input_num',
        tag: 'Calcul mental',
        prompt: 'Calcule cette somme !',
        visualHtml: `<div class="visual-equation">350 + 240 = ?</div>`,
        answer: '590',
        hint: '300 + 200 = 500, puis 50 + 40 = 90.',
        explanation: '350 + 240 = 590 !'
      });
      // Polygon name
      pool.push({
        key: 'ce2_hex',
        type: 'choice',
        tag: 'Géométrie',
        prompt: 'Comment s’appelle un polygone à 6 côtés ?',
        visualHtml: SVG.renderShape('hexagon', '#8b5cf6', 108),
        options: shuffle(['Hexagone', 'Pentagone', 'Carré']).map(o => ({ label: o, value: o })),
        answer: 'Hexagone',
        cols: 3,
        hint: '« Hexa » signifie 6 (comme la France !).',
        explanation: 'C’est un hexagone (6 côtés).'
      });
    } else if (subject === 'decouverte') {
      const qs = [
        { q: 'Quelle planète est surnommée la « planète rouge » ?', e: '🚀', a: 'Mars', opts: ['Mars', 'Vénus', 'Jupiter'] },
        { q: 'Combien de continents compte la Terre ?', e: '🌍', a: '6 ou 7 continents', opts: ['6 ou 7 continents', '3 continents', '12 continents'] },
        { q: 'Comment appelle-t-on le passage de l’eau liquide en vapeur ?', e: '💧', a: 'L’évaporation', opts: ['L’évaporation', 'La solidification', 'La fonte'] },
        { q: 'Quelle est la capitale de la France ?', e: '🗼', a: 'Paris', opts: ['Paris', 'Lyon', 'Marseille'] },
        { q: 'Quelle planète est la plus proche du Soleil ?', e: '☀️', a: 'Mercure', opts: ['Mercure', 'Saturne', 'Terre'] },
        { q: 'Dans le cycle de l’eau, les nuages sont formés de…', e: '☁️', a: 'gouttelettes d’eau', opts: ['gouttelettes d’eau', 'coton', 'fumée'] }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `ce2_dec_${i}`,
          type: 'choice',
          tag: 'Sciences & Espace',
          prompt: item.q,
          visualHtml: `<div class="visual-big-emoji">${item.e}</div>`,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: 'Souviens-toi du système solaire et de la géographie.',
          explanation: `Super ! La réponse est : ${item.a}.`
        });
      });
    } else {
      const seqs = [
        { seq: ['6', '12', '18', '24'], ans: '30', choices: ['28', '30', '32'] },
        { seq: ['25', '50', '75', '100'], ans: '125', choices: ['115', '120', '125'] },
        { seq: ['1', '2', '4', '8'], ans: '16', choices: ['12', '14', '16'] },
        { seq: ['90', '75', '60', '45'], ans: '30', choices: ['25', '30', '35'] }
      ];
      seqs.forEach((s, i) => {
        pool.push({
          key: `ce2_seq_${i}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Trouve la règle et complète la suite !',
          sequence: [...s.seq, '?'],
          options: shuffle(s.choices).map(c => ({ label: c, value: c })),
          answer: s.ans,
          cols: 3,
          hint: 'Regarde si on ajoute toujours pareil ou si on double !',
          explanation: `Bravo ! La suite continue avec ${s.ans}.`
        });
      });
      pool.push({
        key: 'ce2_mem_1',
        type: 'memory',
        tag: 'Mémory Conjugaison',
        prompt: 'Associe chaque verbe à l’infinitif à sa forme avec « nous » au présent !',
        cols: 4,
        pairs: [
          { a: { text: 'être' }, b: { text: 'nous sommes' } },
          { a: { text: 'avoir' }, b: { text: 'nous avons' } },
          { a: { text: 'aller' }, b: { text: 'nous allons' } },
          { a: { text: 'faire' }, b: { text: 'nous faisons' } }
        ],
        hint: 'Cherche la paire infinitif ↔ nous…',
        explanation: 'Superbe maîtrise des verbes !'
      });
    }

    return pool;
  }

  window.Adilou.Content.cycle2 = {
    getPool(level, subject) {
      if (level === 'CP') return genCP(subject);
      if (level === 'CE1') return genCE1(subject);
      return genCE2(subject);
    }
  };
})();
