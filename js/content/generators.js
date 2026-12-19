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

  const uniqueInts = (target, candidates, count = 3, min = 0) => {
    const set = new Set([String(target)]);
    for (const c of shuffle(candidates)) {
      if (set.size >= count + 1) break;
      if (Number.isFinite(c) && c >= min && String(c) !== String(target)) {
        set.add(String(c));
      }
    }
    let step = 1;
    while (set.size < count + 1) {
      const up = Number(target) + step;
      if (up >= min) set.add(String(up));
      if (set.size < count + 1 && Number(target) - step >= min) {
        set.add(String(Number(target) - step));
      }
      step += 1;
    }
    return shuffle(Array.from(set));
  };

  const uniqueStrings = (target, candidates, count = 3) => {
    const set = new Set([target]);
    for (const c of shuffle(candidates)) {
      if (set.size >= count + 1) break;
      if (c && c !== target) set.add(c);
    }
    return shuffle(Array.from(set));
  };

  const COUNT_ITEMS = [
    { emoji: '🍎', singular: 'pomme', plural: 'pommes', dePlural: 'de pommes' },
    { emoji: '⭐', singular: 'étoile', plural: 'étoiles', dePlural: 'd’étoiles' },
    { emoji: '🦋', singular: 'papillon', plural: 'papillons', dePlural: 'de papillons' },
    { emoji: '🐠', singular: 'poisson', plural: 'poissons', dePlural: 'de poissons' },
    { emoji: '🐞', singular: 'coccinelle', plural: 'coccinelles', dePlural: 'de coccinelles' },
    { emoji: '🍓', singular: 'fraise', plural: 'fraises', dePlural: 'de fraises' },
    { emoji: '🎈', singular: 'ballon', plural: 'ballons', dePlural: 'de ballons' },
    { emoji: '🌸', singular: 'fleur', plural: 'fleurs', dePlural: 'de fleurs' },
    { emoji: '🚗', singular: 'voiture', plural: 'voitures', dePlural: 'de voitures' },
    { emoji: '🦆', singular: 'canard', plural: 'canards', dePlural: 'de canards' },
    { emoji: '🍬', singular: 'bonbon', plural: 'bonbons', dePlural: 'de bonbons' },
    { emoji: '🧁', singular: 'gâteau', plural: 'gâteaux', dePlural: 'de gâteaux' },
    { emoji: '🐌', singular: 'escargot', plural: 'escargots', dePlural: 'd’escargots' },
    { emoji: '🐥', singular: 'poussin', plural: 'poussins', dePlural: 'de poussins' }
  ];

  const SHAPES = [
    { id: 'circle', labelWithArt: 'le cercle', short: 'Cercle' },
    { id: 'square', labelWithArt: 'le carré', short: 'Carré' },
    { id: 'triangle', labelWithArt: 'le triangle', short: 'Triangle' },
    { id: 'star', labelWithArt: 'l’étoile', short: 'Étoile' },
    { id: 'rectangle', labelWithArt: 'le rectangle', short: 'Rectangle' },
    { id: 'diamond', labelWithArt: 'le losange', short: 'Losange' },
    { id: 'pentagon', labelWithArt: 'le pentagone', short: 'Pentagone' },
    { id: 'hexagon', labelWithArt: 'l’hexagone', short: 'Hexagone' }
  ];

  const SHAPE_COLORS = [
    { name: 'rouge', hex: '#ef4444' },
    { name: 'bleu', hex: '#3b82f6' },
    { name: 'vert', hex: '#22c55e' },
    { name: 'jaune', hex: '#facc15' },
    { name: 'orange', hex: '#f97316' },
    { name: 'violet', hex: '#8b5cf6' },
    { name: 'rose', hex: '#ec4899' }
  ];

  // Conjugation tables: [je, tu, il, nous, vous, ils]
  const CONJ = {
    present: {
      'être': ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'],
      'avoir': ['ai', 'as', 'a', 'avons', 'avez', 'ont'],
      'aller': ['vais', 'vas', 'va', 'allons', 'allez', 'vont'],
      'faire': ['fais', 'fais', 'fait', 'faisons', 'faites', 'font'],
      'dire': ['dis', 'dis', 'dit', 'disons', 'dites', 'disent'],
      'venir': ['viens', 'viens', 'vient', 'venons', 'venez', 'viennent'],
      'prendre': ['prends', 'prends', 'prend', 'prenons', 'prenez', 'prennent'],
      'pouvoir': ['peux', 'peux', 'peut', 'pouvons', 'pouvez', 'peuvent'],
      'finir': ['finis', 'finis', 'finit', 'finissons', 'finissez', 'finissent'],
      'chanter': ['chante', 'chantes', 'chante', 'chantons', 'chantez', 'chantent'],
      'jouer': ['joue', 'joues', 'joue', 'jouons', 'jouez', 'jouent'],
      'manger': ['mange', 'manges', 'mange', 'mangeons', 'mangez', 'mangent'],
      'parler': ['parle', 'parles', 'parle', 'parlons', 'parlez', 'parlent'],
      'regarder': ['regarde', 'regardes', 'regarde', 'regardons', 'regardez', 'regardent'],
      'marcher': ['marche', 'marches', 'marche', 'marchons', 'marchez', 'marchent']
    },
    imparfait: {
      'être': ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'],
      'avoir': ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'],
      'aller': ['allais', 'allais', 'allait', 'allions', 'alliez', 'allaient'],
      'faire': ['faisais', 'faisais', 'faisait', 'faisions', 'faisiez', 'faisaient'],
      'dire': ['disais', 'disais', 'disait', 'disions', 'disiez', 'disaient'],
      'venir': ['venais', 'venais', 'venait', 'venions', 'veniez', 'venaient'],
      'prendre': ['prenais', 'prenais', 'prenait', 'prenions', 'preniez', 'prenaient'],
      'pouvoir': ['pouvais', 'pouvais', 'pouvait', 'pouvions', 'pouviez', 'pouvaient'],
      'finir': ['finissais', 'finissais', 'finissait', 'finissions', 'finissiez', 'finissaient'],
      'chanter': ['chantais', 'chantais', 'chantait', 'chantions', 'chantiez', 'chantaient'],
      'manger': ['mangeais', 'mangeais', 'mangeait', 'mangions', 'mangiez', 'mangeaient'],
      'voir': ['voyais', 'voyais', 'voyait', 'voyions', 'voyiez', 'voyaient'],
      'partir': ['partais', 'partais', 'partait', 'partions', 'partiez', 'partaient'],
      'vouloir': ['voulais', 'voulais', 'voulait', 'voulions', 'vouliez', 'voulaient']
    },
    futur: {
      'être': ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'],
      'avoir': ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'],
      'aller': ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'],
      'faire': ['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'],
      'dire': ['dirai', 'diras', 'dira', 'dirons', 'direz', 'diront'],
      'venir': ['viendrai', 'viendras', 'viendra', 'viendrons', 'viendrez', 'viendront'],
      'prendre': ['prendrai', 'prendras', 'prendra', 'prendrons', 'prendrez', 'prendront'],
      'pouvoir': ['pourrai', 'pourras', 'pourra', 'pourrons', 'pourrez', 'pourront'],
      'finir': ['finirai', 'finiras', 'finira', 'finirons', 'finirez', 'finiront'],
      'chanter': ['chanterai', 'chanteras', 'chantera', 'chanterons', 'chanterez', 'chanteront'],
      'manger': ['mangerai', 'mangeras', 'mangera', 'mangerons', 'mangerez', 'mangeront'],
      'voir': ['verrai', 'verras', 'verra', 'verrons', 'verrez', 'verront'],
      'partir': ['partirai', 'partiras', 'partira', 'partirons', 'partirez', 'partiront'],
      'vouloir': ['voudrai', 'voudras', 'voudra', 'voudrons', 'voudrez', 'voudront']
    },
    passeCompose: {
      'manger': ['ai mangé', 'as mangé', 'a mangé', 'avons mangé', 'avez mangé', 'ont mangé'],
      'finir': ['ai fini', 'as fini', 'a fini', 'avons fini', 'avez fini', 'ont fini'],
      'prendre': ['ai pris', 'as pris', 'a pris', 'avons pris', 'avez pris', 'ont pris'],
      'voir': ['ai vu', 'as vu', 'a vu', 'avons vu', 'avez vu', 'ont vu'],
      'faire': ['ai fait', 'as fait', 'a fait', 'avons fait', 'avez fait', 'ont fait'],
      'dire': ['ai dit', 'as dit', 'a dit', 'avons dit', 'avez dit', 'ont dit'],
      'pouvoir': ['ai pu', 'as pu', 'a pu', 'avons pu', 'avez pu', 'ont pu'],
      'vouloir': ['ai voulu', 'as voulu', 'a voulu', 'avons voulu', 'avez voulu', 'ont voulu'],
      'venir': ['suis venu(e)', 'es venu(e)', 'est venu(e)', 'sommes venus', 'êtes venus', 'sont venus'],
      'partir': ['suis parti(e)', 'es parti(e)', 'est parti(e)', 'sommes partis', 'êtes partis', 'sont partis']
    },
    passeSimple3: {
      'parler': ['parla', 'parlèrent'],
      'chanter': ['chanta', 'chantèrent'],
      'marcher': ['marcha', 'marchèrent'],
      'jouer': ['joua', 'jouèrent'],
      'finir': ['finit', 'finirent'],
      'choisir': ['choisit', 'choisirent'],
      'partir': ['partit', 'partirent'],
      'venir': ['vint', 'vinrent'],
      'prendre': ['prit', 'prirent'],
      'voir': ['vit', 'virent'],
      'faire': ['fit', 'firent'],
      'dire': ['dit', 'dirent'],
      'être': ['fut', 'furent'],
      'avoir': ['eut', 'eurent'],
      'aller': ['alla', 'allèrent']
    },
    plusQueParfait: {
      'manger': ['avais mangé', 'avais mangé', 'avait mangé', 'avions mangé', 'aviez mangé', 'avaient mangé'],
      'finir': ['avais fini', 'avais fini', 'avait fini', 'avions fini', 'aviez fini', 'avaient fini'],
      'prendre': ['avais pris', 'avais pris', 'avait pris', 'avions pris', 'aviez pris', 'avaient pris'],
      'voir': ['avais vu', 'avais vu', 'avait vu', 'avions vu', 'aviez vu', 'avaient vu'],
      'faire': ['avais fait', 'avais fait', 'avait fait', 'avions fait', 'aviez fait', 'avaient fait'],
      'dire': ['avais dit', 'avais dit', 'avait dit', 'avions dit', 'aviez dit', 'avaient dit'],
      'jouer': ['avais joué', 'avais joué', 'avait joué', 'avions joué', 'aviez joué', 'avaient joué']
    },
    futurAnterieur: {
      'manger': ['aurai mangé', 'auras mangé', 'aura mangé', 'aurons mangé', 'aurez mangé', 'auront mangé'],
      'finir': ['aurai fini', 'auras fini', 'aura fini', 'aurons fini', 'aurez fini', 'auront fini'],
      'prendre': ['aurai pris', 'auras pris', 'aura pris', 'aurons pris', 'aurez pris', 'auront pris'],
      'voir': ['aurai vu', 'auras vu', 'aura vu', 'aurons vu', 'aurez vu', 'auront vu'],
      'faire': ['aurai fait', 'auras fait', 'aura fait', 'aurons fait', 'aurez fait', 'auront fait']
    }
  };

  const PRONOUNS = ['je', 'tu', 'il', 'nous', 'vous', 'ils'];
  const TENSE_LABEL = {
    present: 'au présent',
    imparfait: 'à l’imparfait',
    futur: 'au futur',
    passeCompose: 'au passé composé',
    plusQueParfait: 'au plus-que-parfait',
    futurAnterieur: 'au futur antérieur'
  };

  const formatPronoun = (pronoun, verbForm) => {
    if (pronoun === 'je' && /^[aeiouhâêîôûéèà]/i.test(verbForm)) return 'j’';
    return pronoun + ' ';
  };

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

  function genConjugation(level) {
    const out = [];
    const buildFromTable = (tenseKey, verbs, pronounIndices, maxCount) => {
      const table = CONJ[tenseKey];
      const combos = [];
      for (const verb of verbs) {
        if (!table[verb]) continue;
        for (const pi of pronounIndices) {
          combos.push({ verb, pi });
        }
      }
      for (const { verb, pi } of shuffle(combos).slice(0, maxCount)) {
        const ans = table[verb][pi];
        const allForms = Array.from(new Set([
          ...table[verb],
          ...(CONJ.present[verb] || []),
          ...(CONJ.imparfait[verb] || []),
          ...(CONJ.futur[verb] || [])
        ])).filter(f => f !== ans);
        const opts = uniqueStrings(ans, allForms, 3);
        const pr = PRONOUNS[pi];
        const displayPr = formatPronoun(pr, ans);
        const displayPrBlank = pr === 'je' && /^[aeiouhâêîôûéèà]/i.test(ans) ? 'J’' : cap(pr) + ' ';
        out.push({
          key: `gen_conj_${level}_${tenseKey}_${verb}_${pi}`,
          type: 'choice',
          tag: 'Conjugaison',
          prompt: `Conjugue « ${verb} » ${TENSE_LABEL[tenseKey]} : « ${displayPrBlank}___ »`,
          options: opts.map(o => ({ label: o, value: o })),
          answer: ans,
          cols: opts.length === 4 ? 4 : 3,
          hint: `Regarde bien le sujet « ${pr} » et le temps ${TENSE_LABEL[tenseKey]}.`,
          explanation: `Bravo ! On écrit : « ${displayPr}${ans} ».`
        });
      }
    };

    if (level === 'CE1') {
      buildFromTable('present', ['être', 'avoir', 'aller', 'faire', 'chanter', 'jouer', 'manger', 'parler', 'regarder', 'marcher'], [0, 1, 2, 3, 4, 5], 30);
    } else if (level === 'CE2') {
      buildFromTable('present', ['être', 'avoir', 'aller', 'faire', 'dire', 'venir', 'finir', 'chanter', 'prendre', 'pouvoir'], [0, 1, 2, 3, 4, 5], 16);
      buildFromTable('futur', ['être', 'avoir', 'aller', 'faire', 'dire', 'venir', 'finir', 'chanter', 'prendre', 'pouvoir'], [0, 1, 2, 3, 4, 5], 14);
      buildFromTable('imparfait', ['être', 'avoir', 'aller', 'faire', 'finir', 'chanter', 'manger'], [0, 2, 3, 4, 5], 12);
    } else if (level === 'CM1') {
      buildFromTable('imparfait', ['être', 'avoir', 'manger', 'finir', 'prendre', 'voir', 'venir', 'partir', 'faire', 'dire', 'pouvoir', 'vouloir'], [0, 1, 2, 3, 4, 5], 14);
      buildFromTable('futur', ['manger', 'finir', 'prendre', 'voir', 'venir', 'partir', 'faire', 'dire', 'pouvoir', 'vouloir'], [0, 1, 2, 3, 4, 5], 14);
      buildFromTable('passeCompose', ['manger', 'finir', 'prendre', 'voir', 'venir', 'partir', 'faire', 'dire', 'pouvoir', 'vouloir'], [0, 1, 2, 3, 4, 5], 16);
    } else if (level === 'CM2') {
      // Passé simple 3e pers. sg / pl
      for (const [verb, forms] of Object.entries(CONJ.passeSimple3)) {
        for (const isPl of [false, true]) {
          const ans = isPl ? forms[1] : forms[0];
          const pr = isPl ? 'Ils' : 'Il';
          const decoys = [
            isPl ? forms[0] : forms[1],
            (CONJ.imparfait[verb] || [])[isPl ? 5 : 2],
            (CONJ.futur[verb] || [])[isPl ? 5 : 2],
            (CONJ.present[verb] || [])[isPl ? 5 : 2]
          ].filter(Boolean);
          const opts = uniqueStrings(ans, decoys, 3);
          out.push({
            key: `gen_conj_CM2_ps_${verb}_${isPl ? 'pl' : 'sg'}`,
            type: 'choice',
            tag: 'Passé simple',
            prompt: `Conjugue « ${verb} » au passé simple : « ${pr} ___ »`,
            options: opts.map(o => ({ label: o, value: o })),
            answer: ans,
            cols: opts.length === 4 ? 4 : 3,
            hint: `Au passé simple avec « ${pr.toLowerCase()} », l’action est brève et terminée dans le passé.`,
            explanation: `Excellent ! On écrit : « ${pr} ${ans} ».`
          });
        }
      }
      buildFromTable('plusQueParfait', ['manger', 'finir', 'prendre', 'voir', 'faire', 'dire', 'jouer'], [2, 3, 4, 5], 14);
      buildFromTable('futurAnterieur', ['manger', 'finir', 'prendre', 'voir', 'faire'], [0, 2, 3, 5], 10);
    }
    return out;
  }

  function genMaths(level) {
    const SVG = window.Adilou.SVG;
    const out = [];

    if (level === 'PS') {
      // Counting 1..5 across 14 items (28 distinct combos)
      COUNT_ITEMS.forEach((it, i) => {
        const count1 = (i % 5) + 1;
        const count2 = ((i + 2) % 5) + 1;
        for (const c of [count1, count2]) {
          const itemLabel = c > 1 ? it.plural : it.singular;
          const opts = uniqueInts(c, [1, 2, 3, 4, 5], 2, 1);
          out.push({
            key: `gen_ps_cnt_${it.singular}_${c}`,
            type: 'count',
            tag: 'Compter',
            prompt: `Touche pour compter : combien y a-t-il ${it.dePlural} ?`,
            countEmoji: it.emoji,
            countTotal: c,
            options: opts.map(n => ({ label: n, value: n })),
            answer: String(c),
            cols: 3,
            hint: `Touche chaque ${it.emoji} l’un après l’autre et compte doucement à voix haute.`,
            explanation: `Bravo ! Il y a bien ${c} ${itemLabel}.`
          });
        }
      });
      // Visual "Le plus / Le moins" (1..5)
      const pairs = [[1, 3], [2, 4], [1, 4], [2, 5], [3, 5], [4, 1], [5, 3], [4, 2]];
      pairs.forEach(([a, b], idx) => {
        const askMore = idx % 2 === 0;
        const ans = askMore ? (a > b ? 'A' : 'B') : (a < b ? 'A' : 'B');
        out.push({
          key: `gen_ps_cmp_${a}_${b}_${askMore ? 'more' : 'less'}`,
          type: 'choice',
          tag: 'Comparer',
          prompt: askMore ? 'Où y en a-t-il le PLUS ?' : 'Où y en a-t-il le MOINS ?',
          options: [
            { label: `${a}`, value: 'A', html: `<div style="font-size:2rem;">${'🍎'.repeat(a)}</div>` },
            { label: `${b}`, value: 'B', html: `<div style="font-size:2rem;">${'🍎'.repeat(b)}</div>` }
          ],
          answer: ans,
          cols: 2,
          hint: askMore ? 'Cherche le paquet qui a le plus de pommes.' : 'Cherche le petit paquet.',
          explanation: askMore ? `Oui ! ${Math.max(a, b)} c’est plus que ${Math.min(a, b)}.` : `Oui ! ${Math.min(a, b)} c’est moins que ${Math.max(a, b)}.`
        });
      });
      // Shape + color recognition
      SHAPES.slice(0, 4).forEach((s, si) => {
        SHAPE_COLORS.slice(0, 4).forEach((c, ci) => {
          if ((si + ci) % 2 !== 0) return;
          const otherShapes = shuffle(SHAPES.slice(0, 4).filter(x => x.id !== s.id)).slice(0, 2);
          const opts = shuffle([s, ...otherShapes]).map(x => ({
            label: x.short,
            value: x.id,
            html: SVG.renderShape(x.id, c.hex, 72)
          }));
          out.push({
            key: `gen_ps_shc_${s.id}_${c.name}`,
            type: 'choice',
            tag: 'Formes & Couleurs',
            prompt: `Où est ${s.labelWithArt} ${c.name} ?`,
            options: opts,
            answer: s.id,
            cols: 3,
            hint: `Regarde la forme pour trouver ${s.labelWithArt}.`,
            explanation: `Super ! C’est bien ${s.labelWithArt} ${c.name}.`
          });
        });
      });
      // Size comparison
      const sizeItems = ['🐶', '🚗', '⭐', '🌸', '🎈', '🍎'];
      sizeItems.forEach((em, idx) => {
        const askBig = idx % 2 === 0;
        out.push({
          key: `gen_ps_size_${idx}`,
          type: 'choice',
          tag: 'Taille',
          prompt: askBig ? 'Touche le PLUS GRAND !' : 'Touche le PLUS PETIT !',
          options: shuffle([
            { label: 'Grand', value: 'big', html: `<span style="font-size:4.2rem;">${em}</span>` },
            { label: 'Petit', value: 'small', html: `<span style="font-size:1.7rem;">${em}</span>` }
          ]),
          answer: askBig ? 'big' : 'small',
          cols: 2,
          hint: askBig ? 'Regarde celui qui prend le plus de place.' : 'Regarde le tout petit.',
          explanation: askBig ? 'Bravo ! C’est le plus grand.' : 'Bravo ! C’est le plus petit.'
        });
      });
    } else if (level === 'MS') {
      // Counting 4..10 across 14 items
      COUNT_ITEMS.forEach((it, i) => {
        for (let k = 0; k < 2; k++) {
          const c = 4 + ((i + k * 3) % 7);
          const opts = uniqueInts(c, [c - 2, c - 1, c + 1, c + 2, c + 3], 3, 1);
          out.push({
            key: `gen_ms_cnt_${it.singular}_${c}`,
            type: 'count',
            tag: 'Compter',
            prompt: `Compte bien les ${it.plural} en les touchant !`,
            countEmoji: it.emoji,
            countTotal: c,
            options: opts.map(n => ({ label: n, value: n })),
            answer: String(c),
            cols: 4,
            hint: `Touche chaque ${it.emoji} sans en oublier.`,
            explanation: `Exact ! Il y en a bien ${c}.`
          });
        }
      });
      // Compare 1..10
      for (let a = 2; a <= 9; a += 2) {
        const b = a === 8 ? 10 : a + 3 > 10 ? a - 3 : a + 3;
        const askBig = a % 4 === 0;
        out.push({
          key: `gen_ms_cmp_${a}_${b}_${askBig ? 'big' : 'sml'}`,
          type: 'choice',
          tag: 'Comparer',
          prompt: askBig ? 'Quel nombre est le PLUS GRAND ?' : 'Quel nombre est le PLUS PETIT ?',
          options: shuffle([a, b]).map(n => ({ label: String(n), value: String(n), html: `<span style="font-size:2.4rem;">${n}</span>` })),
          answer: String(askBig ? Math.max(a, b) : Math.min(a, b)),
          cols: 2,
          hint: 'Compte de 1 à 10 pour comparer les deux nombres.',
          explanation: askBig ? `${Math.max(a, b)} est plus grand que ${Math.min(a, b)}.` : `${Math.min(a, b)} est plus petit que ${Math.max(a, b)}.`
        });
      }
      // Just before / just after (1..10)
      for (let n = 2; n <= 9; n++) {
        const after = n % 2 === 0;
        const ans = after ? n + 1 : n - 1;
        const opts = uniqueInts(ans, [n, ans + 1, ans - 1, ans + 2], 3, 1);
        out.push({
          key: `gen_ms_ba_${n}_${after ? 'a' : 'b'}`,
          type: 'choice',
          tag: 'Avant / Après',
          prompt: after ? `Quel nombre vient juste APRÈS ${n} ?` : `Quel nombre vient juste AVANT ${n} ?`,
          visualHtml: `<div class="visual-equation">${after ? `${n} → ?` : `? → ${n}`}</div>`,
          options: opts.map(x => ({ label: x, value: x })),
          answer: String(ans),
          cols: 4,
          hint: 'Compte doucement dans ta tête à partir de 1.',
          explanation: after ? `Juste après ${n}, c’est ${ans}.` : `Juste avant ${n}, c’est ${ans}.`
        });
      }
    } else if (level === 'GS') {
      // Visual additions up to 10 (16 combos)
      const adds = [[1, 2], [2, 2], [2, 3], [3, 3], [4, 2], [4, 3], [5, 2], [5, 3], [4, 4], [5, 4], [6, 2], [6, 3], [7, 2], [5, 5], [3, 6], [7, 3]];
      adds.forEach(([a, b], i) => {
        const em = COUNT_ITEMS[i % 6].emoji;
        const ans = a + b;
        const opts = uniqueInts(ans, [ans - 2, ans - 1, ans + 1, ans + 2], 3, 1);
        out.push({
          key: `gen_gs_add_${a}_${b}`,
          type: 'choice',
          tag: 'Addition',
          prompt: `Combien font ${a} + ${b} ?`,
          visualHtml: `<div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;justify-content:center;"><div style="font-size:1.9rem;background:#fff;padding:6px 12px;border-radius:14px;">${em.repeat(a)}</div><span style="font-size:2rem;font-weight:900;color:#2563eb;">+</span><div style="font-size:1.9rem;background:#fff;padding:6px 12px;border-radius:14px;">${em.repeat(b)}</div></div>`,
          options: opts.map(x => ({ label: x, value: x })),
          answer: String(ans),
          cols: 4,
          hint: `Compte tous les ${em} ensemble.`,
          explanation: `Bravo ! ${a} + ${b} = ${ans}.`
        });
      });
      // Visual subtractions up to 10
      const subs = [[5, 2], [6, 2], [7, 3], [8, 2], [9, 4], [10, 3], [6, 3], [8, 4], [7, 2], [9, 3]];
      subs.forEach(([a, b], i) => {
        const em = COUNT_ITEMS[(i + 2) % 6].emoji;
        const ans = a - b;
        const opts = uniqueInts(ans, [ans - 1, ans + 1, ans + 2, a], 3, 0);
        out.push({
          key: `gen_gs_sub_${a}_${b}`,
          type: 'choice',
          tag: 'Soustraction',
          prompt: `Il y a ${a} ${em}, on en enlève ${b}. Combien en reste-t-il ?`,
          visualHtml: `<div class="visual-equation">${a} − ${b} = ?</div>`,
          options: opts.map(x => ({ label: x, value: x })),
          answer: String(ans),
          cols: 4,
          hint: `Pars de ${a} et compte à rebours de ${b}.`,
          explanation: `Oui ! ${a} − ${b} = ${ans}.`
        });
      });
      // Complements to 10
      for (let a = 1; a <= 9; a++) {
        const ans = 10 - a;
        const opts = uniqueInts(ans, [ans - 1, ans + 1, ans + 2, a], 3, 1);
        out.push({
          key: `gen_gs_comp10_${a}`,
          type: 'choice',
          tag: 'Complément à 10',
          prompt: `Combien faut-il ajouter à ${a} pour faire 10 ?`,
          visualHtml: `<div class="visual-equation">${a} + ? = 10</div>`,
          options: opts.map(x => ({ label: x, value: x })),
          answer: String(ans),
          cols: 4,
          hint: `Lève ${a} doigts et compte ceux qui restent baissés.`,
          explanation: `Super ! ${a} + ${ans} = 10.`
        });
      }
      // Numbers 11..20 reading & before/after
      for (let n = 11; n <= 19; n++) {
        const ans = n + 1;
        const opts = uniqueInts(ans, [ans - 2, n, ans + 1, ans + 2], 3, 10);
        out.push({
          key: `gen_gs_after_${n}`,
          type: 'choice',
          tag: 'Nombres 10–20',
          prompt: `Quel nombre vient juste après ${n} ?`,
          visualHtml: `<div class="visual-equation">${n} → ?</div>`,
          options: opts.map(x => ({ label: x, value: x })),
          answer: String(ans),
          cols: 4,
          hint: 'Compte à partir de dix.',
          explanation: `Après ${n}, vient ${ans} !`
        });
      }
    } else if (level === 'CP') {
      // Mental additions up to 20 (16 combos)
      const pairs = [[6, 5], [7, 4], [8, 5], [9, 6], [7, 7], [8, 8], [9, 4], [6, 8], [11, 5], [12, 6], [13, 4], [14, 5], [8, 7], [9, 9], [10, 7], [12, 7]];
      pairs.forEach(([a, b]) => {
        out.push({
          key: `gen_cp_add_${a}_${b}`,
          type: 'input_num',
          tag: 'Addition',
          prompt: 'Calcule cette addition !',
          visualHtml: `<div class="visual-equation">${a} + ${b} = ?</div>`,
          answer: String(a + b),
          hint: `Pars de ${Math.max(a, b)} et avance de ${Math.min(a, b)}.`,
          explanation: `Bravo ! ${a} + ${b} = ${a + b}.`
        });
      });
      // Subtractions up to 20
      const subs = [[13, 5], [16, 7], [18, 6], [15, 8], [19, 4], [17, 9], [20, 7], [14, 6], [12, 5], [11, 3]];
      subs.forEach(([a, b]) => {
        out.push({
          key: `gen_cp_sub_${a}_${b}`,
          type: 'input_num',
          tag: 'Soustraction',
          prompt: 'Calcule cette soustraction !',
          visualHtml: `<div class="visual-equation">${a} − ${b} = ?</div>`,
          answer: String(a - b),
          hint: `Pars de ${a} et recule de ${b}.`,
          explanation: `Parfait ! ${a} − ${b} = ${a - b}.`
        });
      });
      // Doubles 1..10
      for (let n = 1; n <= 10; n++) {
        out.push({
          key: `gen_cp_dbl_${n}`,
          type: 'input_num',
          tag: 'Doubles',
          prompt: `Quel est le double de ${n} ?`,
          visualHtml: `<div class="visual-equation">${n} + ${n} = ?</div>`,
          answer: String(n * 2),
          hint: `Le double, c’est additionner ${n} avec lui-même.`,
          explanation: `Le double de ${n} est ${n * 2} !`
        });
      }
      // Base 10 tens & ones (12 numbers)
      [14, 18, 22, 26, 31, 35, 43, 47, 52, 58, 64, 69].forEach(num => {
        const t = Math.floor(num / 10);
        const o = num % 10;
        const opts = uniqueInts(num, [num - 10, num + 10, o * 10 + t, num + 1], 3, 1);
        out.push({
          key: `gen_cp_b10_${num}`,
          type: 'choice',
          tag: 'Dizaines & unités',
          prompt: 'Quel nombre est représenté par ces dizaines et unités ?',
          visualHtml: SVG.renderBaseTen(t, o),
          options: opts.map(x => ({ label: x, value: x })),
          answer: String(num),
          cols: 4,
          hint: `${t} barre(s) de 10 et ${o} petit(s) cube(s).`,
          explanation: `${t} dizaines et ${o} unités = ${num}.`
        });
      });
      // All 12 full hours
      for (let h = 1; h <= 12; h++) {
        const opts = uniqueInts(h, [h + 1 > 12 ? 1 : h + 1, h + 3 > 12 ? h - 9 : h + 3, h + 6 > 12 ? h - 6 : h + 6], 2, 1);
        out.push({
          key: `gen_cp_clk_${h}`,
          type: 'choice',
          tag: 'Lire l’heure',
          prompt: 'Quelle heure affiche cette horloge ?',
          visualHtml: SVG.renderClock(h, 0, 148),
          options: opts.map(x => ({ label: `${x} h 00`, value: x })),
          answer: String(h),
          cols: 3,
          hint: 'La grande aiguille bleue est sur le 12 : regarde la petite aiguille rouge !',
          explanation: `Il est ${h} h 00 pile.`
        });
      }
    } else if (level === 'CE1') {
      // Tables x2, x3, x4, x5, x10 (30 combos)
      [2, 3, 4, 5, 10].forEach(a => {
        [2, 3, 4, 5, 6, 7, 8, 9].slice(0, 6).forEach(b => {
          out.push({
            key: `gen_ce1_mul_${a}_${b}`,
            type: 'input_num',
            tag: 'Multiplication',
            prompt: 'Calcule ce produit !',
            visualHtml: `<div class="visual-equation">${a} × ${b} = ?</div>`,
            answer: String(a * b),
            hint: `C’est ${b} fois le nombre ${a}.`,
            explanation: `Bravo ! ${a} × ${b} = ${a * b}.`
          });
        });
      });
      // Additions / subtractions to 100
      const adds = [[24, 15], [32, 18], [46, 23], [55, 25], [38, 12], [61, 29], [44, 34], [27, 41], [58, 19], [72, 16]];
      adds.forEach(([a, b]) => {
        out.push({
          key: `gen_ce1_add_${a}_${b}`,
          type: 'input_num',
          tag: 'Calcul mental',
          prompt: 'Calcule cette somme !',
          visualHtml: `<div class="visual-equation">${a} + ${b} = ?</div>`,
          answer: String(a + b),
          hint: 'Additionne les dizaines puis les unités.',
          explanation: `Exact ! ${a} + ${b} = ${a + b}.`
        });
      });
      const subs = [[50, 15], [64, 20], [78, 25], [90, 30], [45, 12], [82, 14], [67, 23], [56, 16]];
      subs.forEach(([a, b]) => {
        out.push({
          key: `gen_ce1_sub_${a}_${b}`,
          type: 'input_num',
          tag: 'Soustraction',
          prompt: 'Calcule cette différence !',
          visualHtml: `<div class="visual-equation">${a} − ${b} = ?</div>`,
          answer: String(a - b),
          hint: 'Retire d’abord les dizaines puis les unités.',
          explanation: `Super ! ${a} − ${b} = ${a - b}.`
        });
      });
      // Complements to 100
      [10, 20, 30, 40, 50, 60, 70, 80, 90, 25, 75, 45].forEach(a => {
        out.push({
          key: `gen_ce1_c100_${a}`,
          type: 'input_num',
          tag: 'Complément à 100',
          prompt: `Combien faut-il ajouter à ${a} pour faire 100 ?`,
          visualHtml: `<div class="visual-equation">${a} + ? = 100</div>`,
          answer: String(100 - a),
          hint: 'Complète d’abord à la dizaine supérieure puis à 100.',
          explanation: `${a} + ${100 - a} = 100 !`
        });
      });
      // Half-hour clocks
      for (let h = 1; h <= 10; h += 1) {
        const m = h % 2 === 0 ? 30 : 0;
        const label = `${h} h ${m === 0 ? '00' : '30'}`;
        const opts = uniqueStrings(label, [
          `${h} h ${m === 0 ? '30' : '00'}`,
          `${h + 1} h ${m === 0 ? '00' : '30'}`,
          `${h === 1 ? 12 : h - 1} h 30`
        ], 2);
        out.push({
          key: `gen_ce1_clk_${h}_${m}`,
          type: 'choice',
          tag: 'Lire l’heure',
          prompt: 'Quelle heure affiche cette horloge ?',
          visualHtml: SVG.renderClock(h, m, 148),
          options: opts.map(x => ({ label: x, value: x })),
          answer: label,
          cols: 3,
          hint: m === 30 ? 'La grande aiguille sur le 6 indique 30 minutes (et demie).' : 'La grande aiguille sur le 12 indique l’heure pile.',
          explanation: `Il est ${label}.`
        });
      }
      // Simple halves
      [4, 6, 8, 10, 12, 16, 20, 30, 40, 50].forEach(n => {
        out.push({
          key: `gen_ce1_half_${n}`,
          type: 'input_num',
          tag: 'Moitiés',
          prompt: `Quelle est la moitié de ${n} ?`,
          answer: String(n / 2),
          hint: `Partage ${n} en deux parts égales.`,
          explanation: `La moitié de ${n} est ${n / 2}.`
        });
      });
    } else if (level === 'CE2') {
      // Tables x3..x9 (30 combos)
      for (let a = 3; a <= 9; a++) {
        for (const b of [4, 6, 7, 8, 9]) {
          out.push({
            key: `gen_ce2_mul_${a}_${b}`,
            type: 'input_num',
            tag: 'Tables ×2 à ×9',
            prompt: 'Calcule ce produit !',
            visualHtml: `<div class="visual-equation">${a} × ${b} = ?</div>`,
            answer: String(a * b),
            hint: `Pense à ${a} × ${b - 1} puis ajoute ${a}.`,
            explanation: `${a} × ${b} = ${a * b} !`
          });
        }
      }
      // Mental math to 1000
      const big = [[250, 150], [420, 180], [340, 260], [510, 290], [630, 170], [480, 120], [720, 280], [190, 310]];
      big.forEach(([a, b]) => {
        out.push({
          key: `gen_ce2_add_${a}_${b}`,
          type: 'input_num',
          tag: 'Calcul mental',
          prompt: 'Calcule de tête !',
          visualHtml: `<div class="visual-equation">${a} + ${b} = ?</div>`,
          answer: String(a + b),
          hint: 'Additionne les centaines puis les dizaines.',
          explanation: `${a} + ${b} = ${a + b}.`
        });
      });
      // Clocks :15, :30, :45
      [[2, 15], [4, 45], [7, 15], [9, 30], [10, 45], [5, 15], [8, 45], [1, 30]].forEach(([h, m]) => {
        const lbl = `${h} h ${m}`;
        const opts = uniqueStrings(lbl, [
          `${h} h ${m === 15 ? 45 : 15}`,
          `${h} h 30`,
          `${h + 1} h ${m}`
        ], 2);
        out.push({
          key: `gen_ce2_clk_${h}_${m}`,
          type: 'choice',
          tag: 'Lire l’heure',
          prompt: 'Quelle heure indique l’horloge ?',
          visualHtml: SVG.renderClock(h, m, 148),
          options: opts.map(o => ({ label: o, value: o })),
          answer: lbl,
          cols: 3,
          hint: 'Chaque grand chiffre représente 5 minutes (3 → 15, 6 → 30, 9 → 45).',
          explanation: `Il est ${lbl}.`
        });
      });
      // Square & rectangle perimeters
      [5, 6, 7, 8, 9, 12].forEach(s => {
        out.push({
          key: `gen_ce2_psq_${s}`,
          type: 'input_num',
          tag: 'Périmètre',
          prompt: 'Quel est le périmètre de ce carré ?',
          visualHtml: SVG.renderGeometryFigure('square', s, s, 'cm'),
          unit: 'cm',
          answer: String(s * 4),
          hint: 'Un carré a 4 côtés égaux : côté × 4.',
          explanation: `${s} × 4 = ${s * 4} cm.`
        });
      });
      [[7, 4], [8, 5], [9, 3], [10, 6], [12, 5], [6, 4]].forEach(([w, h]) => {
        out.push({
          key: `gen_ce2_prec_${w}_${h}`,
          type: 'input_num',
          tag: 'Périmètre',
          prompt: 'Quel est le périmètre de ce rectangle ?',
          visualHtml: SVG.renderGeometryFigure('rect', w, h, 'cm'),
          unit: 'cm',
          answer: String(2 * (w + h)),
          hint: '(Longueur + largeur) × 2.',
          explanation: `(${w} + ${h}) × 2 = ${2 * (w + h)} cm.`
        });
      });
    } else if (level === 'CM1') {
      // Visual fractions (15 distinct)
      const fracs = [
        [1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5],
        [1, 6], [5, 6], [3, 8], [5, 8], [7, 8], [3, 10]
      ];
      fracs.forEach(([n, d]) => {
        const ans = `${n}/${d}`;
        const decoys = fracs.filter(([fn, fd]) => `${fn}/${fd}` !== ans).map(([fn, fd]) => `${fn}/${fd}`);
        const opts = uniqueStrings(ans, decoys, 3);
        out.push({
          key: `gen_cm1_frac_${n}_${d}`,
          type: 'choice',
          tag: 'Fractions',
          prompt: 'Quelle fraction est coloriée en orange ?',
          visualHtml: SVG.renderFractionPie(n, d, 148, '#f97316'),
          options: opts.map(o => ({ label: o, value: o })),
          answer: ans,
          cols: 4,
          hint: 'Numérateur (parts coloriées) / Dénominateur (total des parts).',
          explanation: `Il y a ${n} part(s) sur ${d}, donc ${ans}.`
        });
      });
      // Exact Euclidean divisions
      const divs = [[24, 3], [32, 4], [40, 5], [42, 6], [49, 7], [56, 8], [63, 9], [72, 8], [81, 9], [54, 6], [35, 7], [48, 8], [64, 8], [90, 9], [70, 7], [96, 8]];
      divs.forEach(([a, b]) => {
        out.push({
          key: `gen_cm1_div_${a}_${b}`,
          type: 'input_num',
          tag: 'Division',
          prompt: 'Calcule le quotient exact !',
          visualHtml: `<div class="visual-equation">${a} ÷ ${b} = ?</div>`,
          answer: String(a / b),
          hint: `Dans la table de ${b}, qu’est-ce qui fait ${a} ?`,
          explanation: `${a} ÷ ${b} = ${a / b}.`
        });
      });
      // Decimal additions
      const decs = [['1,5', '2,5', '4'], ['3,2', '1,8', '5'], ['0,5', '0,5', '1'], ['4,4', '2,6', '7'], ['1,2', '3,5', '4,7'], ['2,3', '1,4', '3,7'], ['5,5', '1,5', '7'], ['0,25', '0,75', '1'], ['2,8', '1,2', '4'], ['3,6', '2,4', '6']];
      decs.forEach(([a, b, ans], i) => {
        out.push({
          key: `gen_cm1_dec_${i}`,
          type: 'input_num',
          allowComma: true,
          tag: 'Décimaux',
          prompt: `Calcule : ${a} + ${b} = ?`,
          visualHtml: `<div class="visual-equation">${a} + ${b} = ?</div>`,
          answer: ans,
          hint: 'Additionne les unités puis les dixièmes/centièmes.',
          explanation: `${a} + ${b} = ${ans} !`
        });
      });
      // Conversions
      const convs = [
        ['2 m', '200', 'cm'], ['5 m', '500', 'cm'], ['3 km', '3000', 'm'], ['4 kg', '4000', 'g'],
        ['2 L', '200', 'cL'], ['1 h 30', '90', 'min'], ['2 h', '120', 'min'], ['3 h', '180', 'min']
      ];
      convs.forEach(([q, a, u], i) => {
        out.push({
          key: `gen_cm1_conv_${i}`,
          type: 'input_num',
          tag: 'Conversions',
          prompt: `Convertis ${q} en ${u} :`,
          unit: u,
          answer: a,
          hint: '1 m = 100 cm, 1 km = 1 000 m, 1 kg = 1 000 g, 1 L = 100 cL, 1 h = 60 min.',
          explanation: `${q} = ${a} ${u}.`
        });
      });
    } else if (level === 'CM2') {
      // Areas of rectangles & squares
      [[8, 5], [12, 4], [9, 6], [11, 7], [15, 4], [10, 8], [7, 6], [14, 3]].forEach(([w, h]) => {
        out.push({
          key: `gen_cm2_area_${w}_${h}`,
          type: 'input_num',
          tag: 'Aire',
          prompt: 'Calcule l’AIRE de ce rectangle (en cm²).',
          visualHtml: SVG.renderGeometryFigure('rect', w, h, 'cm'),
          unit: 'cm²',
          answer: String(w * h),
          hint: 'Aire = Longueur × largeur.',
          explanation: `${w} × ${h} = ${w * h} cm².`
        });
      });
      [6, 7, 8, 9, 10, 12].forEach(s => {
        out.push({
          key: `gen_cm2_asq_${s}`,
          type: 'input_num',
          tag: 'Aire',
          prompt: 'Calcule l’AIRE de ce carré (en cm²).',
          visualHtml: SVG.renderGeometryFigure('square', s, s, 'cm'),
          unit: 'cm²',
          answer: String(s * s),
          hint: 'Aire du carré = côté × côté.',
          explanation: `${s} × ${s} = ${s * s} cm².`
        });
      });
      // Fractions of quantities
      const fqty = [
        [1, 2, 36, 18], [1, 4, 24, 6], [3, 4, 20, 15], [3, 4, 40, 30], [1, 3, 27, 9],
        [2, 3, 18, 12], [2, 5, 25, 10], [3, 5, 30, 18], [1, 5, 50, 10], [4, 5, 20, 16]
      ];
      fqty.forEach(([n, d, total, ans]) => {
        out.push({
          key: `gen_cm2_fqty_${n}_${d}_${total}`,
          type: 'input_num',
          tag: 'Fractions',
          prompt: `Combien font ${n}/${d} de ${total} ?`,
          visualHtml: `<div class="visual-equation">${n}/${d} de ${total} = ?</div>`,
          answer: String(ans),
          hint: `Divise ${total} par ${d}, puis multiplie par ${n}.`,
          explanation: `${total} ÷ ${d} = ${total / d}, puis × ${n} = ${ans}.`
        });
      });
      // Percentages
      const pcts = [
        [10, 90, 9], [10, 150, 15], [10, 240, 24], [20, 50, 10], [20, 100, 20],
        [25, 80, 20], [25, 60, 15], [50, 140, 70], [50, 96, 48], [75, 40, 30], [75, 100, 75]
      ];
      pcts.forEach(([p, v, ans]) => {
        out.push({
          key: `gen_cm2_pct_${p}_${v}`,
          type: 'input_num',
          tag: 'Pourcentages',
          prompt: `Calcule ${p} % de ${v}.`,
          visualHtml: `<div class="visual-equation">${p} % de ${v} = ?</div>`,
          answer: String(ans),
          hint: p === 50 ? '50 % = la moitié.' : p === 25 ? '25 % = ÷ 4.' : p === 10 ? '10 % = ÷ 10.' : `Calcule d’abord 10 % ou 25 % de ${v}.`,
          explanation: `${p} % de ${v} = ${ans}.`
        });
      });
      // Decimal × / ÷ 10, 100, 1000
      const dops = [
        ['3,4 × 10', '34'], ['2,75 × 100', '275'], ['0,6 × 10', '6'], ['1,2 × 1000', '1200'],
        ['45 ÷ 10', '4,5'], ['320 ÷ 100', '3,2'], ['12,5 × 10', '125'], ['0,45 × 100', '45'],
        ['7 ÷ 10', '0,7'], ['8,9 × 100', '890']
      ];
      dops.forEach(([expr, ans], i) => {
        out.push({
          key: `gen_cm2_dop_${i}`,
          type: 'input_num',
          allowComma: true,
          tag: 'Décimaux',
          prompt: `Calcule : ${expr} = ?`,
          visualHtml: `<div class="visual-equation">${expr} = ?</div>`,
          answer: ans,
          hint: 'Pour ×10/100/1000 on décale la virgule à droite ; pour ÷ à gauche.',
          explanation: `${expr} = ${ans}.`
        });
      });
      // Full metric & time conversions
      const convs = [
        ['4,2 km', '4200', 'm'], ['1,8 kg', '1800', 'g'], ['2,5 L', '250', 'cL'],
        ['0,75 L', '750', 'mL'], ['3 h 15', '195', 'min'], ['1 h 45', '105', 'min'],
        ['450 cm', '4,5', 'm'], ['2500 g', '2,5', 'kg']
      ];
      convs.forEach(([q, a, u], i) => {
        out.push({
          key: `gen_cm2_conv_${i}`,
          type: 'input_num',
          allowComma: true,
          tag: 'Conversions',
          prompt: `Convertis ${q} en ${u} :`,
          unit: u,
          answer: a,
          hint: 'Utilise le tableau des unités (kilo, hecto, déca, unité, déci, centi, milli) ou 1 h = 60 min.',
          explanation: `${q} = ${a} ${u}.`
        });
      });
    }

    return out;
  }

  function genLogique(level) {
    const out = [];
    if (level === 'GS' || level === 'CP' || level === 'CE1' || level === 'CE2' || level === 'CM1' || level === 'CM2') {
      const specs = {
        GS: [[1, 1], [2, 2], [0, 2], [10, -1], [5, 1], [1, 2], [9, -1], [12, 1]],
        CP: [[2, 2], [5, 5], [1, 2], [0, 3], [20, -2], [15, -1], [4, 2], [10, 2], [3, 3], [18, -3]],
        CE1: [[4, 4], [10, 10], [5, 5], [6, 3], [100, -10], [50, -5], [2, 4], [12, 6], [7, 7], [90, -10]],
        CE2: [[8, 8], [15, 15], [25, 25], [100, -15], [7, 7], [9, 9], [12, 12], [200, 50], [60, -12], [11, 11]],
        CM1: [[12, 12], [15, 15], [25, 25], [100, -12], [14, 7], [1, 4], [2, 6], [30, 15], [13, 13], [18, 9]],
        CM2: [[17, 17], [19, 19], [25, 12], [200, -25], [16, 8], [14, 14], [23, 23], [150, -15], [32, 16], [11, 22]]
      }[level];

      specs.forEach(([start, step], idx) => {
        const seq = [0, 1, 2, 3].map(k => String(start + step * k));
        const ans = start + step * 4;
        const opts = uniqueInts(ans, [ans - Math.abs(step), ans + Math.abs(step), ans + 1, ans - 1, ans + step], 3, 0);
        out.push({
          key: `gen_log_seq_${level}_${idx}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Trouve le nombre qui complète la suite !',
          sequence: [...seq, '?'],
          options: opts.map(o => ({ label: o, value: o })),
          answer: String(ans),
          cols: 4,
          hint: step > 0 ? `On ajoute ${step} à chaque fois !` : `On enlève ${Math.abs(step)} à chaque fois !`,
          explanation: `Bravo ! ${start + step * 3} ${step > 0 ? '+' : '−'} ${Math.abs(step)} = ${ans}.`
        });
      });
    }
    return out;
  }

  window.Adilou.Content.Generators = {
    getPool(level, subject) {
      if (subject === 'maths') return genMaths(level);
      if (subject === 'francais') return genConjugation(level);
      if (subject === 'logique') return genLogique(level);
      return [];
    }
  };
})();
