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

  const COLORS = [
    { name: 'Rouge', hex: '#ef4444' },
    { name: 'Bleu', hex: '#3b82f6' },
    { name: 'Jaune', hex: '#facc15' },
    { name: 'Vert', hex: '#22c55e' },
    { name: 'Orange', hex: '#f97316' },
    { name: 'Rose', hex: '#ec4899' },
    { name: 'Violet', hex: '#8b5cf6' }
  ];

  const SHAPES = [
    { id: 'circle', name: 'Cercle (rond)', labelWithArt: 'le cercle', shortName: 'cercle', color: '#ef4444' },
    { id: 'square', name: 'Carré', labelWithArt: 'le carré', shortName: 'carré', color: '#3b82f6' },
    { id: 'triangle', name: 'Triangle', labelWithArt: 'le triangle', shortName: 'triangle', color: '#22c55e' },
    { id: 'star', name: 'Étoile', labelWithArt: 'l’étoile', shortName: 'étoile', color: '#facc15' },
    { id: 'rectangle', name: 'Rectangle', labelWithArt: 'le rectangle', shortName: 'rectangle', color: '#f97316' }
  ];

  const COUNT_ITEMS = [
    { emoji: '🍎', singular: 'pomme', plural: 'pommes', dePlural: 'de pommes' },
    { emoji: '⭐', singular: 'étoile', plural: 'étoiles', dePlural: 'd’étoiles' },
    { emoji: '🦋', singular: 'papillon', plural: 'papillons', dePlural: 'de papillons' },
    { emoji: '🐠', singular: 'poisson', plural: 'poissons', dePlural: 'de poissons' },
    { emoji: '🐞', singular: 'coccinelle', plural: 'coccinelles', dePlural: 'de coccinelles' },
    { emoji: '🍓', singular: 'fraise', plural: 'fraises', dePlural: 'de fraises' },
    { emoji: '🎈', singular: 'ballon', plural: 'ballons', dePlural: 'de ballons' }
  ];

  const ANIMALS_PS = [
    { name: 'Le chat', emoji: '🐱', sound: 'Miaou', home: 'la maison', food: 'du poisson' },
    { name: 'Le chien', emoji: '🐶', sound: 'Ouaf ouaf', home: 'la niche', food: 'un os' },
    { name: 'La vache', emoji: '🐮', sound: 'Meuh', home: 'la ferme', food: 'de l’herbe' },
    { name: 'Le canard', emoji: '🦆', sound: 'Coin coin', home: 'la mare', food: 'des graines' },
    { name: 'Le lion', emoji: '🦁', sound: 'Roaaar', home: 'la savane', food: 'de la viande' },
    { name: 'La grenouille', emoji: '🐸', sound: 'Croâ croâ', home: 'l’étang', food: 'des mouches' },
    { name: 'Le mouton', emoji: '🐑', sound: 'Bêêê', home: 'le pré', food: 'de l’herbe' }
  ];

  const SYLLABLE_WORDS_MS = [
    { word: 'CHAT', emoji: '🐱', syllables: 1 },
    { word: 'LION', emoji: '🦁', syllables: 1 },
    { word: 'SOLEIL', emoji: '☀️', syllables: 2 },
    { word: 'LAPIN', emoji: '🐰', syllables: 2 },
    { word: 'MOTO', emoji: '🏍️', syllables: 2 },
    { word: 'BATEAU', emoji: '⛵', syllables: 2 },
    { word: 'BANANE', emoji: '🍌', syllables: 2 },
    { word: 'PAPILLON', emoji: '🦋', syllables: 3 },
    { word: 'TOMATE', emoji: '🍅', syllables: 2 },
    { word: 'ÉLÉPHANT', emoji: '🐘', syllables: 3 },
    { word: 'CHOCOLAT', emoji: '🍫', syllables: 3 },
    { word: 'ANIMAL', emoji: '🐶', syllables: 3 }
  ];

  const INITIAL_WORDS_GS = [
    { word: 'AVION', letter: 'A', emoji: '✈️' },
    { word: 'BALLON', letter: 'B', emoji: '🎈' },
    { word: 'CHAT', letter: 'C', emoji: '🐱' },
    { word: 'DAUPHIN', letter: 'D', emoji: '🐬' },
    { word: 'ÉTOILE', letter: 'E', emoji: '⭐' },
    { word: 'FLEUR', letter: 'F', emoji: '🌸' },
    { word: 'GIRAFE', letter: 'G', emoji: '🦒' },
    { word: 'LUNE', letter: 'L', emoji: '🌙' },
    { word: 'MAISON', letter: 'M', emoji: '🏠' },
    { word: 'ORANGE', letter: 'O', emoji: '🍊' },
    { word: 'POMME', letter: 'P', emoji: '🍎' },
    { word: 'ROBOT', letter: 'R', emoji: '🤖' },
    { word: 'SOLEIL', letter: 'S', emoji: '☀️' },
    { word: 'TORTUE', letter: 'T', emoji: '🐢' },
    { word: 'VÉLO', letter: 'V', emoji: '🚲' }
  ];

  const BUILD_WORDS_GS = [
    { word: 'BATEAU', parts: ['BA', 'TEAU'], emoji: '⛵' },
    { word: 'LAPIN', parts: ['LA', 'PIN'], emoji: '🐰' },
    { word: 'MOTO', parts: ['MO', 'TO'], emoji: '🏍️' },
    { word: 'SOLEIL', parts: ['SO', 'LEIL'], emoji: '☀️' },
    { word: 'POMME', parts: ['POM', 'ME'], emoji: '🍎' },
    { word: 'VÉLO', parts: ['VÉ', 'LO'], emoji: '🚲' },
    { word: 'FUSÉE', parts: ['FU', 'SÉE'], emoji: '🚀' },
    { word: 'ROBOT', parts: ['RO', 'BOT'], emoji: '🤖' }
  ];

  function genPS(subject) {
    const SVG = window.Adilou.SVG;
    const pool = [];

    if (subject === 'francais') {
      // Colors identification
      COLORS.forEach(c => {
        const distractors = pickUnique(COLORS.filter(x => x.name !== c.name), 2);
        const options = shuffle([c, ...distractors]).map(x => ({
          label: x.name,
          value: x.name,
          html: SVG.renderColorSwatch(x.hex, '', 66)
        }));
        pool.push({
          key: `ps_col_${c.name}`,
          type: 'choice',
          tag: 'Couleurs',
          prompt: `Touche la couleur ${c.name.toLowerCase()} !`,
          speakText: `Touche la couleur ${c.name.toLowerCase()} !`,
          options,
          answer: c.name,
          cols: 3,
          hint: `Regarde bien les couleurs et cherche celle qui est ${c.name.toLowerCase()}.`,
          explanation: `Oui ! C’est bien la couleur ${c.name.toLowerCase()}.`
        });
      });

      // Big / Small animal or object words
      const vocab = [
        { q: 'pomme', e: '🍎', d: ['🚗', '🐶'] },
        { q: 'ballon', e: '🎈', d: ['🌻', '🐱'] },
        { q: 'maison', e: '🏠', d: ['🍌', '🐟'] },
        { q: 'soleil', e: '☀️', d: ['🌙', '🍎'] },
        { q: 'voiture', e: '🚗', d: ['🍰', '🐸'] }
      ];
      vocab.forEach(v => {
        const opts = shuffle([
          { label: v.q.toUpperCase(), value: v.e, emoji: v.e },
          { label: '', value: v.d[0], emoji: v.d[0] },
          { label: '', value: v.d[1], emoji: v.d[1] }
        ]);
        pool.push({
          key: `ps_voc_${v.q}`,
          type: 'choice',
          tag: 'Premier mot',
          prompt: `Où est : ${v.q} ?`,
          options: opts,
          answer: v.e,
          cols: 3,
          hint: `Cherche l’image qui représente ${v.q}.`,
          explanation: `Bravo ! C’est bien : ${v.q} !`
        });
      });
    } else if (subject === 'maths') {
      // Counting 1..5
      for (let count = 1; count <= 5; count++) {
        const item = rand(COUNT_ITEMS);
        const others = pickUnique([1, 2, 3, 4, 5].filter(n => n !== count), 2);
        const itemLabel = count > 1 ? item.plural : item.singular;
        pool.push({
          key: `ps_count_${count}`,
          type: 'count',
          tag: 'Compter',
          prompt: `Touche chaque objet pour compter : combien y a-t-il ${item.dePlural} ?`,
          countEmoji: item.emoji,
          countTotal: count,
          options: shuffle([count, ...others]).map(n => ({ label: String(n), value: String(n) })),
          answer: String(count),
          cols: 3,
          hint: `Touche chaque ${item.emoji} l’un après l’autre et compte doucement à voix haute.`,
          explanation: `Bravo ! Il y a bien ${count} ${itemLabel}.`
        });
      }
      // Simple shapes
      SHAPES.slice(0, 4).forEach(s => {
        const distractors = pickUnique(SHAPES.slice(0, 4).filter(x => x.id !== s.id), 2);
        pool.push({
          key: `ps_shape_${s.id}`,
          type: 'choice',
          tag: 'Formes',
          prompt: `Où est ${s.labelWithArt} ?`,
          options: shuffle([s, ...distractors]).map(x => ({
            label: x.name.split(' ')[0],
            value: x.id,
            html: SVG.renderShape(x.id, x.color, 72)
          })),
          answer: s.id,
          cols: 3,
          hint: `Regarde bien les côtés et les pointes pour trouver ${s.labelWithArt}.`,
          explanation: `Super ! C’est bien ${s.labelWithArt}.`
        });
      });
    } else if (subject === 'decouverte') {
      ANIMALS_PS.forEach(a => {
        const distractors = pickUnique(ANIMALS_PS.filter(x => x.name !== a.name), 2);
        pool.push({
          key: `ps_sound_${a.name}`,
          type: 'choice',
          tag: 'Animaux',
          prompt: `Qui fait « ${a.sound} ! » ?`,
          options: shuffle([a, ...distractors]).map(x => ({
            label: x.name,
            value: x.name,
            emoji: x.emoji
          })),
          answer: a.name,
          cols: 3,
          hint: `Écoute bien : « ${a.sound} ! »`,
          explanation: `Oui ! ${a.name} fait « ${a.sound} ! »`
        });
      });
      // Animal home
      ANIMALS_PS.slice(0, 4).forEach(a => {
        const distractors = pickUnique(ANIMALS_PS.filter(x => x.home !== a.home), 2);
        pool.push({
          key: `ps_home_${a.name}`,
          type: 'choice',
          tag: 'Maisons',
          prompt: `Où habite ${a.name.toLowerCase()} ?`,
          visualHtml: `<div class="visual-big-emoji">${a.emoji}</div>`,
          options: shuffle([a, ...distractors]).map(x => ({
            label: x.home,
            value: x.home
          })),
          answer: a.home,
          cols: 3,
          hint: `Pense à l’endroit où aime vivre ${a.name.toLowerCase()}.`,
          explanation: `${a.name} vit dans ${a.home}.`
        });
      });
    } else {
      // Logique PS: odd-one-out + simple AB pattern + 6-card memory
      const odds = [
        { items: ['🍎', '🍎', '🍌', '🍎'], ans: '🍌', name: 'La banane' },
        { items: ['🐶', '🐶', '🚗', '🐶'], ans: '🚗', name: 'La voiture' },
        { items: ['⭐', '⭐', '⭐', '🌸'], ans: '🌸', name: 'La fleur' },
        { items: ['🐱', '🐟', '🐱', '🐱'], ans: '🐟', name: 'Le poisson' }
      ];
      odds.forEach((o, idx) => {
        const uniqueChoices = Array.from(new Set(o.items));
        pool.push({
          key: `ps_odd_${idx}`,
          type: 'choice',
          tag: 'Intrus',
          prompt: 'Trouve l’intrus (celui qui n’est pas pareil) !',
          visualHtml: `<div style="font-size:3rem;display:flex;gap:14px;">${o.items.map(i => `<span>${i}</span>`).join('')}</div>`,
          options: shuffle(uniqueChoices).map(i => ({ label: '', value: i, emoji: i })),
          answer: o.ans,
          cols: 2,
          hint: 'Trois dessins sont pareils, un seul est différent !',
          explanation: `Bravo ! ${o.name} était l’intrus.`
        });
      });

      const patterns = [
        { seq: ['🔴', '🔵', '🔴', '🔵'], ans: '🔴', choices: ['🔴', '🔵', '🟡'] },
        { seq: ['🍎', '🍌', '🍎', '🍌'], ans: '🍎', choices: ['🍎', '🍌', '🍇'] },
        { seq: ['⭐', '🌙', '⭐', '🌙'], ans: '⭐', choices: ['⭐', '🌙', '☀️'] }
      ];
      patterns.forEach((p, idx) => {
        pool.push({
          key: `ps_seq_${idx}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Que doit-on mettre à la place du ? ?',
          sequence: [...p.seq, '?'],
          options: shuffle(p.choices).map(c => ({ label: '', value: c, emoji: c })),
          answer: p.ans,
          cols: 3,
          hint: 'Regarde bien les deux dessins qui se répètent.',
          explanation: `Génial ! C’était bien ${p.ans}.`
        });
      });

      pool.push({
        key: 'ps_mem_1',
        type: 'memory',
        tag: 'Mémory',
        prompt: 'Retrouve les 3 paires d’animaux identiques !',
        cols: 3,
        pairs: [
          { a: { text: '🐱', big: true }, b: { text: '🐱', big: true } },
          { a: { text: '🐶', big: true }, b: { text: '🐶', big: true } },
          { a: { text: '🐰', big: true }, b: { text: '🐰', big: true } }
        ],
        hint: 'Retourne deux cartes et essaie de te souvenir de leur place !',
        explanation: 'Bravo ! Tu as une super mémoire !'
      });
    }

    return pool;
  }

  function genMS(subject) {
    const SVG = window.Adilou.SVG;
    const pool = [];

    if (subject === 'francais') {
      // Uppercase letters recognition
      const letters = ['A', 'B', 'C', 'D', 'E', 'F', 'L', 'M', 'O', 'P', 'R', 'S', 'T'];
      pickUnique(letters, 5).forEach(l => {
        const dist = pickUnique(letters.filter(x => x !== l), 3);
        pool.push({
          key: `ms_let_${l}`,
          type: 'choice',
          tag: 'Lettres',
          prompt: `Trouve la lettre ${l} !`,
          speakText: `Trouve la lettre ${l}`,
          options: shuffle([l, ...dist]).map(x => ({
            label: x,
            value: x,
            html: `<span style="font-size:2.4rem;font-weight:900;color:#1d4ed8;">${x}</span>`
          })),
          answer: l,
          cols: 4,
          hint: `La lettre cherchée est : ${l}.`,
          explanation: `Parfait ! C’est bien la lettre ${l}.`
        });
      });
      // Count syllables
      pickUnique(SYLLABLE_WORDS_MS, 5).forEach(w => {
        pool.push({
          key: `ms_syl_${w.word}`,
          type: 'choice',
          tag: 'Syllabes',
          prompt: `Frappe dans tes mains : combien de syllabes dans « ${w.word} » ?`,
          visualHtml: `<div class="visual-big-emoji">${w.emoji}</div><div class="visual-word-highlight">${w.word}</div>`,
          options: [1, 2, 3].map(n => ({ label: `${n} syllabe${n > 1 ? 's' : ''}`, value: String(n), emoji: '👏'.repeat(n) })),
          answer: String(w.syllables),
          cols: 3,
          hint: `Dis « ${w.word} » doucement en tapant dans tes mains.`,
          explanation: `Bravo ! ${w.word} a ${w.syllables} syllabe${w.syllables > 1 ? 's' : ''}.`
        });
      });
    } else if (subject === 'maths') {
      // Counting 5..10
      for (let count = 4; count <= 10; count++) {
        const item = rand(COUNT_ITEMS);
        const candidates = [count - 1, count + 1, count + 2, count - 2].filter(n => n >= 1 && n <= 12);
        const others = pickUnique(candidates, 3);
        pool.push({
          key: `ms_count_${count}`,
          type: 'count',
          tag: 'Compter',
          prompt: `Compte bien les ${item.plural} en les touchant !`,
          countEmoji: item.emoji,
          countTotal: count,
          options: shuffle([count, ...others]).map(n => ({ label: String(n), value: String(n) })),
          answer: String(count),
          cols: 4,
          hint: `Touche chaque dessin un par un sans en oublier.`,
          explanation: `Exact ! Il y en a bien ${count}.`
        });
      }
      // Bigger number
      const pairs = [[3, 7], [9, 4], [2, 6], [8, 5]];
      pairs.forEach(([a, b], idx) => {
        pool.push({
          key: `ms_big_${idx}`,
          type: 'choice',
          tag: 'Comparer',
          prompt: 'Quel est le nombre le PLUS GRAND ?',
          options: shuffle([a, b]).map(n => ({
            label: String(n),
            value: String(n),
            html: `<span style="font-size:2.4rem;">${n}</span>`
          })),
          answer: String(Math.max(a, b)),
          cols: 2,
          hint: 'Compte de 1 à 10 : le plus grand arrive après !',
          explanation: `${Math.max(a, b)} est plus grand que ${Math.min(a, b)}.`
        });
      });
      // Shape recognition
      SHAPES.forEach(s => {
        const dist = pickUnique(SHAPES.filter(x => x.id !== s.id), 3);
        pool.push({
          key: `ms_sh_${s.id}`,
          type: 'choice',
          tag: 'Formes',
          prompt: `Quelle forme est montrée ici ?`,
          visualHtml: SVG.renderShape(s.id, s.color, 118),
          options: shuffle([s, ...dist]).map(x => ({ label: x.name.split(' ')[0], value: x.id })),
          answer: s.id,
          cols: 2,
          hint: `Compte les pointes et les côtés de cette forme.`,
          explanation: `Bravo ! C’est un ${s.name}.`
        });
      });
    } else if (subject === 'decouverte') {
      const qs = [
        { q: 'Quelle saison est très chaude et parfaite pour la plage ?', e: '🏖️', a: 'L’été', opts: ['L’été', 'L’hiver', 'L’automne'] },
        { q: 'Quelle saison apporte la neige et le froid ?', e: '⛄', a: 'L’hiver', opts: ['L’hiver', 'Le printemps', 'L’été'] },
        { q: 'Quel fruit est jaune et courbé ?', e: '🍌', a: 'La banane', opts: ['La banane', 'La fraise', 'Le raisin'] },
        { q: 'Que porte-t-on quand il pleut ?', e: '🌧️', a: 'Un parapluie', opts: ['Un parapluie', 'Des lunettes de soleil', 'Un maillot'] },
        { q: 'Quel animal a un très long cou ?', e: '🌿', a: 'La girafe', opts: ['La girafe', 'La tortue', 'Le pingouin'] },
        { q: 'Avec quelle partie du corps écoute-t-on la musique ?', e: '🎵', a: 'Les oreilles', opts: ['Les oreilles', 'Les mains', 'Les pieds'] }
      ];
      qs.forEach((item, idx) => {
        pool.push({
          key: `ms_dec_${idx}`,
          type: 'choice',
          tag: 'Découverte',
          prompt: item.q,
          visualHtml: `<div class="visual-big-emoji">${item.e}</div>`,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: 'Regarde bien le dessin pour trouver la bonne idée.',
          explanation: `Super ! La bonne réponse est : ${item.a}.`
        });
      });
    } else {
      const seqs = [
        { seq: ['🔺', '🟦', '🔺', '🟦'], ans: '🔺', choices: ['🔺', '🟦', '🟡'] },
        { seq: ['🍎', '🍎', '🍊', '🍎', '🍎'], ans: '🍊', choices: ['🍎', '🍊', '🍌'] },
        { seq: ['1', '2', '3', '4'], ans: '5', choices: ['5', '6', '2'] },
        { seq: ['🐱', '🐶', '🐱', '🐶'], ans: '🐱', choices: ['🐱', '🐶', '🐸'] }
      ];
      seqs.forEach((s, idx) => {
        pool.push({
          key: `ms_seq_${idx}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Complète la suite d’Adilou !',
          sequence: [...s.seq, '?'],
          options: shuffle(s.choices).map(c => ({ label: c, value: c })),
          answer: s.ans,
          cols: 3,
          hint: 'Regarde l’ordre des éléments qui reviennent.',
          explanation: `Bien joué ! La suite continue avec ${s.ans}.`
        });
      });
      pool.push({
        key: 'ms_mem_1',
        type: 'memory',
        tag: 'Mémory',
        prompt: 'Retrouve les 4 paires de fruits !',
        cols: 4,
        pairs: [
          { a: { text: '🍎', big: true }, b: { text: '🍎', big: true } },
          { a: { text: '🍌', big: true }, b: { text: '🍌', big: true } },
          { a: { text: '🍓', big: true }, b: { text: '🍓', big: true } },
          { a: { text: '🍇', big: true }, b: { text: '🍇', big: true } }
        ],
        hint: 'Concentre-toi bien sur la place de chaque fruit.',
        explanation: 'Bravo ! Toutes les paires sont trouvées !'
      });
    }

    return pool;
  }

  function genGS(subject) {
    const pool = [];

    if (subject === 'francais') {
      pickUnique(INITIAL_WORDS_GS, 4).forEach(w => {
        const allLetters = Array.from(new Set(INITIAL_WORDS_GS.map(x => x.letter)));
        const dist = pickUnique(allLetters.filter(l => l !== w.letter), 3);
        pool.push({
          key: `gs_init_${w.word}`,
          type: 'choice',
          tag: 'Son d’attaque',
          prompt: `Par quelle lettre commence le mot « ${w.word} » ?`,
          visualHtml: `<div class="visual-big-emoji">${w.emoji}</div>`,
          options: shuffle([w.letter, ...dist]).map(l => ({
            label: l,
            value: l,
            html: `<span style="font-size:2.2rem;font-weight:900;color:#7c3aed;">${l}</span>`
          })),
          answer: w.letter,
          cols: 4,
          hint: `Écoute bien le tout premier son de « ${w.word} ».`,
          explanation: `Bravo ! ${w.word} commence par la lettre ${w.letter}.`
        });
      });

      pickUnique(BUILD_WORDS_GS, 4).forEach(w => {
        const decoys = pickUnique(['MA', 'LI', 'PU', 'RI', 'NO', 'TA'].filter(s => !w.parts.includes(s)), 2);
        pool.push({
          key: `gs_build_${w.word}`,
          type: 'build_word',
          tag: 'Construis le mot',
          prompt: `Assemble les syllabes pour écrire le mot :`,
          visualHtml: `<div class="visual-big-emoji">${w.emoji}</div>`,
          targetParts: w.parts,
          tiles: shuffle([...w.parts, ...decoys]),
          answer: w.word,
          hint: `Le mot a ${w.parts.length} syllabes et commence par « ${w.parts[0]} ».`,
          explanation: `Super ! Tu as écrit ${w.word} !`
        });
      });
    } else if (subject === 'maths') {
      // Visual additions up to 10
      const sums = [[2, 3], [3, 2], [4, 2], [3, 4], [5, 2], [4, 4], [5, 3], [6, 2]];
      pickUnique(sums, 5).forEach(([a, b], idx) => {
        const ans = a + b;
        const dist = pickUnique([ans - 2, ans - 1, ans + 1, ans + 2].filter(n => n > 0 && n <= 12), 3);
        pool.push({
          key: `gs_add_${idx}_${a}_${b}`,
          type: 'choice',
          tag: 'Petite addition',
          prompt: `Combien font ${a} + ${b} ?`,
          visualHtml: `
            <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;justify-content:center;">
              <div style="font-size:2.1rem;background:#fff;padding:8px 14px;border-radius:16px;">${'🍎'.repeat(a)}</div>
              <span style="font-size:2.2rem;font-weight:900;color:#2563eb;">+</span>
              <div style="font-size:2.1rem;background:#fff;padding:8px 14px;border-radius:16px;">${'🍎'.repeat(b)}</div>
            </div>`,
          options: shuffle([ans, ...dist]).map(n => ({ label: String(n), value: String(n) })),
          answer: String(ans),
          cols: 4,
          hint: `Compte toutes les pommes ensemble !`,
          explanation: `Oui ! ${a} + ${b} = ${ans}.`
        });
      });

      // Numbers 11..20
      const bigNums = [11, 12, 13, 14, 15, 16, 18, 20];
      pickUnique(bigNums, 3).forEach(n => {
        const names = {
          11: 'onze', 12: 'douze', 13: 'treize', 14: 'quatorze',
          15: 'quinze', 16: 'seize', 18: 'dix-huit', 20: 'vingt'
        };
        const dist = pickUnique(bigNums.filter(x => x !== n), 3);
        pool.push({
          key: `gs_read_${n}`,
          type: 'choice',
          tag: 'Grands nombres',
          prompt: `Quel est le nombre « ${names[n]} » ?`,
          options: shuffle([n, ...dist]).map(x => ({
            label: String(x),
            value: String(x),
            html: `<span style="font-size:2rem;font-weight:900;">${x}</span>`
          })),
          answer: String(n),
          cols: 4,
          hint: `Écoute bien : ${names[n]}.`,
          explanation: `Bravo ! « ${names[n]} » s’écrit ${n}.`
        });
      });
    } else if (subject === 'decouverte') {
      const qs = [
        { q: 'Quel jour vient juste après lundi ?', e: '📅', a: 'Mardi', opts: ['Mardi', 'Jeudi', 'Samedi'] },
        { q: 'Quel jour vient juste après vendredi ?', e: '📅', a: 'Samedi', opts: ['Samedi', 'Mercredi', 'Dimanche'] },
        { q: 'À quelle saison les feuilles tombent-elles des arbres ?', e: '🍂', a: 'L’automne', opts: ['L’automne', 'Le printemps', 'L’été'] },
        { q: 'À quelle saison les fleurs poussent-elles partout ?', e: '🌸', a: 'Le printemps', opts: ['Le printemps', 'L’hiver', 'L’automne'] },
        { q: 'De quoi a besoin une graine pour pousser ?', e: '🌱', a: 'D’eau et de lumière', opts: ['D’eau et de lumière', 'De bonbons', 'De neige'] },
        { q: 'Quel animal est le plus grand : la fourmi, le chat ou l’éléphant ?', e: '🌿', a: 'L’éléphant', opts: ['L’éléphant', 'La fourmi', 'Le chat'] }
      ];
      qs.forEach((item, idx) => {
        pool.push({
          key: `gs_dec_${idx}`,
          type: 'choice',
          tag: 'Temps & Nature',
          prompt: item.q,
          visualHtml: `<div class="visual-big-emoji">${item.e}</div>`,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: 'Pense à ce que tu observes dans l’année.',
          explanation: `Bravo ! La réponse est : ${item.a}.`
        });
      });
    } else {
      const seqs = [
        { seq: ['2', '4', '6', '8'], ans: '10', choices: ['9', '10', '12'] },
        { seq: ['10', '9', '8', '7'], ans: '6', choices: ['5', '6', '8'] },
        { seq: ['🟢', '🟡', '🔴', '🟢', '🟡'], ans: '🔴', choices: ['🟢', '🟡', '🔴'] },
        { seq: ['5', '6', '7', '8'], ans: '9', choices: ['9', '10', '4'] }
      ];
      seqs.forEach((s, idx) => {
        pool.push({
          key: `gs_seq_${idx}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Trouve ce qui complète la suite !',
          sequence: [...s.seq, '?'],
          options: shuffle(s.choices).map(c => ({ label: c, value: c })),
          answer: s.ans,
          cols: 3,
          hint: 'Observe si ça monte, descend ou se répète.',
          explanation: `Bien vu ! C’était ${s.ans}.`
        });
      });
      pool.push({
        key: 'gs_mem_1',
        type: 'memory',
        tag: 'Mémory Lettres',
        prompt: 'Associe chaque MAJUSCULE avec sa minuscule !',
        cols: 4,
        pairs: [
          { a: { text: 'A', big: true }, b: { text: 'a', big: true } },
          { a: { text: 'B', big: true }, b: { text: 'b', big: true } },
          { a: { text: 'M', big: true }, b: { text: 'm', big: true } },
          { a: { text: 'R', big: true }, b: { text: 'r', big: true } }
        ],
        hint: 'Cherche la grande et la petite version de chaque lettre.',
        explanation: 'Bravo ! Tu connais bien les majuscules et minuscules !'
      });
    }

    return pool;
  }

  window.Adilou.Content.maternelle = {
    getPool(level, subject) {
      if (level === 'PS') return genPS(subject);
      if (level === 'MS') return genMS(subject);
      return genGS(subject);
    }
  };
})();
