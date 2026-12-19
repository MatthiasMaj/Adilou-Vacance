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
      key,
      type: 'choice',
      tag,
      prompt,
      options: opts,
      answer: ansVal,
      cols: opts.length === 4 ? 4 : opts.length === 2 ? 2 : 3,
      hint: extra.hint || 'Observe bien les indices !',
      explanation: extra.explanation || `Bravo ! C’est bien : ${ansVal}.`
    }, extra);
  }

  function makeMem(key, tag, prompt, pairs, cols = 4) {
    return {
      key,
      type: 'memory',
      tag,
      prompt,
      cols,
      pairs,
      hint: 'Retourne deux cartes et mémorise leur position !',
      explanation: 'Super mémoire ! Toutes les paires sont trouvées !'
    };
  }

  function bankPS(subject) {
    const SVG = window.Adilou.SVG;
    const out = [];

    if (subject === 'francais') {
      const extraColors = [
        { name: 'Marron', hex: '#78350f', obj: 'un ours en peluche' },
        { name: 'Noir', hex: '#1e293b', obj: 'la nuit' },
        { name: 'Blanc', hex: '#f8fafc', obj: 'la neige' },
        { name: 'Vert', hex: '#22c55e', obj: 'la grenouille' },
        { name: 'Jaune', hex: '#facc15', obj: 'le soleil' },
        { name: 'Rouge', hex: '#ef4444', obj: 'la coccinelle' },
        { name: 'Bleu', hex: '#3b82f6', obj: 'la mer' },
        { name: 'Orange', hex: '#f97316', obj: 'la carotte' }
      ];
      extraColors.forEach((c, i) => {
        const dist = shuffle(extraColors.filter(x => x.name !== c.name)).slice(0, 2);
        out.push(makeChoice(
          `bps_cobj_${i}`,
          'Couleurs',
          `De quelle couleur est ${c.obj} ?`,
          { label: c.name, value: c.name, html: SVG.renderColorSwatch(c.hex, '', 58) },
          dist.map(d => ({ label: d.name, value: d.name, html: SVG.renderColorSwatch(d.hex, '', 58) })),
          {
            hint: `Imagine ${c.obj} dans ta tête.`,
            explanation: `Oui ! ${c.obj} est ${c.name.toLowerCase()}.`
          }
        ));
      });

      const vocab = [
        ['banane', '🍌', '🚗', '🐶'], ['chat', '🐱', '🍌', '🚌'], ['chien', '🐶', '🍎', '🌙'],
        ['étoile', '⭐', '🍰', '🚲'], ['lune', '🌙', '🍓', '🐸'], ['fleur', '🌸', '🚀', '🐟'],
        ['arbre', '🌳', '🧁', '🐢'], ['avion', '✈️', '🍋', '🐱'], ['train', '🚂', '🍇', '🐥'],
        ['bateau', '⛵', '🥕', '🐻'], ['gâteau', '🎂', '🌧️', '🚲'], ['glace', '🍦', '🚗', '🐘'],
        ['cadeau', '🎁', '🦆', '🌽'], ['chapeau', '👒', '🐟', '🍉'], ['chaussure', '👟', '⭐', '🐰'],
        ['livre', '📖', '🍓', '🐸'], ['nuage', '☁️', '🍕', '🐶'], ['pluie', '🌧️', '🎈', '🦁'],
        ['neige', '⛄', '🍉', '🚗'], ['poisson', '🐟', '🎂', '🚁'], ['papillon', '🦋', '🚌', '🍎'],
        ['tortue', '🐢', '🍦', '🚂'], ['lapin', '🐰', '☂️', '🍌'], ['ours', '🐻', '🚀', '🍇'],
        ['vélo', '🚲', '🍓', '🦆'], ['parapluie', '☂️', '🐱', '🍰'], ['carotte', '🥕', '⛵', '🐻'],
        ['fraise', '🍓', '🚂', '🐸'], ['cerise', '🍒', '☁️', '🐶'], ['camion', '🚚', '🌸', '🍎']
      ];
      vocab.forEach(([word, ok, d1, d2], i) => {
        out.push(makeChoice(
          `bps_voc_${i}`,
          'Vocabulaire',
          `Touche l’image : ${word} !`,
          { label: word.toUpperCase(), value: ok, emoji: ok },
          [{ label: '', value: d1, emoji: d1 }, { label: '', value: d2, emoji: d2 }],
          {
            hint: `Cherche le dessin qui montre : ${word}.`,
            explanation: `Bravo ! C’est bien : ${word}.`
          }
        ));
      });

      const opposites = [
        ['jour', 'nuit', '☀️', '🌙', '🚗'], ['chaud', 'froid', '🔥', '❄️', '🍎'],
        ['content', 'triste', '😊', '😢', '🎈'], ['grand', 'petit', '🐘', '🐭', '🌸'],
        ['rapide', 'lent', '🐆', '🐢', '🍰'], ['propre', 'sale', '✨', '💩', '🚂'],
        ['ouvert', 'fermé', '📖', '📕', '🐶'], ['mouillé', 'sec', '🌧️', '🌵', '🍌'],
        ['haut', 'bas', '⬆️', '⬇️', '🐱'], ['beaucoup', 'peu', '🧺', '🫐', '🚌']
      ];
      opposites.forEach(([w1, w2, e1, e2, d], i) => {
        out.push(makeChoice(
          `bps_opp_${i}`,
          'Contraires',
          `Quel est le contraire de « ${w1} » ?`,
          { label: w2, value: w2, emoji: e2 },
          [{ label: w1, value: w1, emoji: e1 }, { label: '', value: d, emoji: d }],
          {
            visualHtml: `<div class="visual-big-emoji">${e1}</div>`,
            hint: `Si ce n’est pas ${w1}, c’est…`,
            explanation: `Le contraire de ${w1}, c’est ${w2} !`
          }
        ));
      });
    } else if (subject === 'decouverte') {
      const qs = [
        ['Qui fait « Cocorico ! » ?', '🐓', 'Le coq', ['Le coq', 'La vache', 'Le chat']],
        ['Qui fait « Groin groin ! » ?', '🐷', 'Le cochon', ['Le cochon', 'Le canard', 'Le cheval']],
        ['Qui fait « Hennit ! » (Hiiii !) ?', '🐴', 'Le cheval', ['Le cheval', 'La poule', 'Le mouton']],
        ['Qui fait « Cot cot codêt ! » ?', '🐔', 'La poule', ['La poule', 'Le chien', 'Le lion']],
        ['Qui fait « Bzz bzz ! » ?', '🐝', 'L’abeille', ['L’abeille', 'Le poisson', 'La tortue']],
        ['Qui fait « Hou hou ! » la nuit ?', '🦉', 'Le hibou', ['Le hibou', 'Le lapin', 'La vache']],
        ['Qui fait « Cui cui ! » ?', '🐦', 'L’oiseau', ['L’oiseau', 'Le cheval', 'Le chien']],
        ['Qui fait « Sssss ! » ?', '🐍', 'Le serpent', ['Le serpent', 'Le mouton', 'Le canard']],
        ['Quel animal vit dans l’eau ?', '🌊', 'Le poisson', ['Le poisson', 'Le chat', 'La poule']],
        ['Quel animal a une trompe ?', '🌿', 'L’éléphant', ['L’éléphant', 'La souris', 'Le canard']],
        ['Quel animal saute et a des grandes oreilles ?', '🥕', 'Le lapin', ['Le lapin', 'Le poisson', 'Le serpent']],
        ['Quel animal a des rayures noires et blanches ?', '🌍', 'Le zèbre', ['Le zèbre', 'Le cochon', 'Le poussin']],
        ['Qui est le bébé du chat ?', '🐱', 'Le chaton', ['Le chaton', 'Le chiot', 'Le poussin']],
        ['Qui est le bébé du chien ?', '🐶', 'Le chiot', ['Le chiot', 'Le veau', 'Le chaton']],
        ['Qui est le bébé de la poule ?', '🐔', 'Le poussin', ['Le poussin', 'Le porcelet', 'L’agneau']],
        ['Qui est le bébé de la vache ?', '🐮', 'Le veau', ['Le veau', 'Le poussin', 'Le chaton']],
        ['Avec quoi voit-on ?', '👀', 'Les yeux', ['Les yeux', 'Les pieds', 'Les mains']],
        ['Avec quoi sent-on une fleur ?', '🌸', 'Le nez', ['Le nez', 'Les oreilles', 'Les genoux']],
        ['Avec quoi mange-t-on une pomme ?', '🍎', 'La bouche', ['La bouche', 'Les yeux', 'Les cheveux']],
        ['Avec quoi applaudit-on ?', '👏', 'Les mains', ['Les mains', 'Le nez', 'Les oreilles']],
        ['Avec quoi court-on ?', '🏃', 'Les jambes', ['Les jambes', 'Les bras', 'Le cou']],
        ['Quel fruit est rouge avec des petits grains ?', '🧺', 'La fraise', ['La fraise', 'La banane', 'L’orange']],
        ['Quel légume est orange et croquant ?', '🐰', 'La carotte', ['La carotte', 'La pomme', 'La cerise']],
        ['Quel objet vole dans le ciel ?', '☁️', 'L’avion', ['L’avion', 'Le bateau', 'Le train']],
        ['Quel véhicule roule sur l’eau ?', '🌊', 'Le bateau', ['Le bateau', 'La voiture', 'Le vélo']],
        ['Quel véhicule roule sur des rails ?', '🛤️', 'Le train', ['Le train', 'L’avion', 'Le bateau']],
        ['Que met-on sur la tête quand il fait froid ?', '❄️', 'Un bonnet', ['Un bonnet', 'Un maillot', 'Des lunettes']],
        ['Que met-on sur les mains en hiver ?', '⛄', 'Des gants', ['Des gants', 'Un short', 'Des sandales']],
        ['Que fait-on la nuit ?', '🌙', 'On dort', ['On dort', 'On va à la plage', 'On prend le petit-déjeuner']],
        ['Que utilise-t-on pour se brosser les dents ?', '😁', 'Une brosse à dents', ['Une brosse à dents', 'Un peigne', 'Une fourchette']],
        ['Que utilise-t-on pour se coiffer ?', '💇', 'Une brosse', ['Une brosse', 'Une cuillère', 'Un ballon']],
        ['Où vit le pingouin ?', '🧊', 'Sur la banquise', ['Sur la banquise', 'Dans le désert', 'Dans la forêt']]
      ];
      qs.forEach(([prompt, emoji, ans, opts], i) => {
        out.push(makeChoice(`bps_dec_${i}`, 'Découverte', prompt, ans, opts.filter(o => o !== ans), {
          visualHtml: `<div class="visual-big-emoji">${emoji}</div>`,
          hint: 'Regarde bien le dessin pour trouver la bonne réponse.',
          explanation: `Super ! La bonne réponse est : ${ans}.`
        }));
      });
    } else if (subject === 'logique') {
      const odds = [
        [['🚗', '🚗', '🚗', '🍎'], '🍎', 'La pomme'], [['🐶', '🐱', '🐶', '🐶'], '🐱', 'Le chat'],
        [['🌸', '🌸', '⚽', '🌸'], '⚽', 'Le ballon'], [['🍌', '🍌', '🍌', '🐟'], '🐟', 'Le poisson'],
        [['⭐', '🌙', '⭐', '⭐'], '🌙', 'La lune'], [['🧁', '🧁', '🚗', '🧁'], '🚗', 'La voiture'],
        [['🐸', '🐸', '🐸', '☂️'], '☂️', 'Le parapluie'], [['🍓', '🍓', '🧸', '🍓'], '🧸', 'Le nounours'],
        [['🚂', '🚂', '🚂', '🍇'], '🍇', 'Le raisin'], [['🦆', '🦆', '🦆', '🎁'], '🎁', 'Le cadeau'],
        [['🌈', '🌈', '🌈', '🥕'], '🥕', 'La carotte'], [['🐻', '🐻', '🍰', '🐻'], '🍰', 'Le gâteau'],
        [['🍎', '🍎', '🍎', '🐧'], '🐧', 'Le pingouin'], [['🎈', '🎈', '🎈', '🐢'], '🐢', 'La tortue'],
        [['🌞', '🌞', '👢', '🌞'], '👢', 'La botte'], [['🦋', '🦋', '🦋', '🍋'], '🍋', 'Le citron'],
        [['🚲', '🚲', '🚲', '🍪'], '🍪', 'Le biscuit'], [['🐰', '🐰', '🎩', '🐰'], '🎩', 'Le chapeau'],
        [['🐬', '🐬', '🐬', '🌳'], '🌳', 'L’arbre'], [['🍕', '🍕', '🍕', '🐝'], '🐝', 'L’abeille']
      ];
      odds.forEach(([items, ans, name], i) => {
        const choices = Array.from(new Set(items));
        out.push(makeChoice(`bps_odd_${i}`, 'Intrus', 'Trouve l’intrus !', { label: '', value: ans, emoji: ans }, choices.filter(x => x !== ans).map(x => ({ label: '', value: x, emoji: x })), {
          visualHtml: `<div style="font-size:2.9rem;display:flex;gap:12px;">${items.map(x => `<span>${x}</span>`).join('')}</div>`,
          hint: 'Trois images sont pareilles, une seule est différente !',
          explanation: `Bravo ! ${name} était l’intrus.`
        }));
      });
      const pats = [
        [['🟢', '🟡', '🟢', '🟡'], '🟢', ['🟢', '🟡', '🔴']],
        [['🐶', '🐱', '🐶', '🐱'], '🐶', ['🐶', '🐱', '🐸']],
        [['🚗', '🚂', '🚗', '🚂'], '🚗', ['🚗', '🚂', '✈️']],
        [['🍓', '🍌', '🍓', '🍌'], '🍓', ['🍓', '🍌', '🍎']],
        [['☀️', '☁️', '☀️', '☁️'], '☀️', ['☀️', '☁️', '🌧️']],
        [['🌸', '🌳', '🌸', '🌳'], '🌸', ['🌸', '🌳', '🍄']],
        [['🎈', '🎁', '🎈', '🎁'], '🎈', ['🎈', '🎁', '🎂']],
        [['🐟', '🦆', '🐟', '🦆'], '🐟', ['🐟', '🦆', '🐢']],
        [['❤️', '💙', '❤️', '💙'], '❤️', ['❤️', '💙', '💚']],
        [['🧁', '🍪', '🧁', '🍪'], '🧁', ['🧁', '🍪', '🍦']]
      ];
      pats.forEach(([seq, ans, ch], i) => {
        out.push({
          key: `bps_pat_${i}`, type: 'sequence', tag: 'Suite logique',
          prompt: 'Que doit-on mettre à la place du ? ?',
          sequence: [...seq, '?'],
          options: shuffle(ch).map(c => ({ label: '', value: c, emoji: c })),
          answer: ans, cols: 3,
          hint: 'Regarde les deux dessins qui se répètent.',
          explanation: `Oui ! C’était ${ans}.`
        });
      });
      // 7 extra Memory decks (total 8 with base)
      const decks = [
        ['Ferme', ['🐮', '🐷', '🐔']], ['Savane', ['🦁', '🐘', '🦒']],
        ['Fruits', ['🍎', '🍌', '🍓']], ['Transports', ['🚗', '🚂', '✈️']],
        ['Météo', ['☀️', '🌧️', '🌈']], ['Mer', ['🐟', '🐬', '🐢']],
        ['Goûter', ['🧁', '🍪', '🍦']]
      ];
      decks.forEach(([label, ems], i) => {
        out.push(makeMem(`bps_mem_${i}`, `Mémory ${label}`, `Retrouve les 3 paires : ${label} !`,
          ems.map(e => ({ a: { text: e, big: true }, b: { text: e, big: true } })), 3));
      });
    }
    return out;
  }

  function bankMS(subject) {
    const out = [];
    if (subject === 'francais') {
      const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
      alphabet.forEach(l => {
        const dist = shuffle(alphabet.filter(x => x !== l)).slice(0, 3);
        out.push(makeChoice(`bms_let_${l}`, 'Lettres', `Trouve la lettre ${l} !`,
          { label: l, value: l, html: `<span style="font-size:2.4rem;color:#1d4ed8;">${l}</span>` },
          dist.map(d => ({ label: d, value: d, html: `<span style="font-size:2.4rem;color:#1d4ed8;">${d}</span>` })),
          { speakText: `Trouve la lettre ${l}`, hint: `Cherche la lettre : ${l}.`, explanation: `Bravo ! C’est bien ${l}.` }
        ));
      });
      const syls = [
        ['BUS', '🚌', 1], ['TRAIN', '🚂', 1], ['LIT', '🛏️', 1], ['PAIN', '🥖', 1], ['OURS', '🐻', 1],
        ['FUSÉE', '🚀', 2], ['FUSEAU', '🧵', 2], ['CITRON', '🍋', 2], ['CAROTTE', '🥕', 2], ['CAHIER', '📓', 2],
        ['TORTUE', '🐢', 2], ['GIRAFE', '🦒', 2], ['POISSON', '🐟', 2], ['COCHON', '🐷', 2], ['MOUTON', '🐑', 2],
        ['BANANE', '🍌', 2], ['CANARD', '🦆', 2], ['BALLON', '🎈', 2], ['BONBON', '🍬', 2], ['VELO', '🚲', 2],
        ['DINOSAURE', '🦖', 3], ['CROCODILE', '🐊', 3], ['ESCARGOT', '🐌', 3], ['PARAPLUIE', '☂️', 3], ['HÉLICOPTÈRE', '🚁', 4],
        ['PAPILLON', '🦋', 3], ['COCCINELLE', '🐞', 3], ['CAMION', '🚚', 2]
      ];
      syls.forEach(([w, e, n], i) => {
        out.push(makeChoice(`bms_syl_${i}`, 'Syllabes', `Combien de syllabes dans « ${w} » ?`,
          { label: `${n} syllabe${n > 1 ? 's' : ''}`, value: String(n), emoji: '👏'.repeat(Math.min(4, n)) },
          [1, 2, 3].filter(x => x !== n).slice(0, 2).map(x => ({ label: `${x} syllabe${x > 1 ? 's' : ''}`, value: String(x), emoji: '👏'.repeat(x) })),
          { visualHtml: `<div class="visual-big-emoji">${e}</div><div class="visual-word-highlight">${w}</div>`, hint: `Frappe dans tes mains en disant ${w}.`, explanation: `${w} a ${n} syllabe${n > 1 ? 's' : ''}.` }
        ));
      });
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quel animal hiberne en hiver ?', '🐻', 'L’ours', ['L’ours', 'Le dauphin', 'Le coq']],
        ['Quel sens utilise-t-on pour goûter une glace ?', '🍦', 'Le goût (la langue)', ['Le goût (la langue)', 'L’odorat', 'La vue']],
        ['Que trouve-t-on dans le ciel la nuit ?', '🌌', 'Les étoiles', ['Les étoiles', 'Les nuages de neige', 'L’arc-en-ciel']],
        ['Quand apparaît un arc-en-ciel ?', '🌈', 'Soleil + pluie', ['Soleil + pluie', 'Pendant la nuit', 'Quand il neige']],
        ['Quelle plante pique si on la touche ?', '🌵', 'Le cactus', ['Le cactus', 'La fraise', 'La salade']],
        ['De quelle couleur sont les feuilles en automne ?', '🍂', 'Orange et jaune', ['Orange et jaune', 'Bleu', 'Violet']],
        ['Quel animal construit une toile ?', '🕸️', 'L’araignée', ['L’araignée', 'Le chat', 'La tortue']],
        ['Quel animal fabrique du miel ?', '🍯', 'L’abeille', ['L’abeille', 'La grenouille', 'Le chien']],
        ['Que boit un bébé chat ?', '🐱', 'Du lait', ['Du lait', 'Du soda', 'Du café']],
        ['Quel fruit pousse dans un pommier ?', '🌳', 'La pomme', ['La pomme', 'La fraise', 'La banane']],
        ['Quel objet protège du soleil ?', '☀️', 'Une casquette', ['Une casquette', 'Des bottes de pluie', 'Un bonnet']],
        ['Qui éteint les incendies ?', '🚒', 'Les pompiers', ['Les pompiers', 'Les boulangers', 'Les jardiniers']],
        ['Qui prépare le pain ?', '🥖', 'Le boulanger', ['Le boulanger', 'Le médecin', 'Le pilote']],
        ['Qui soigne quand on est malade ?', '🩺', 'Le médecin', ['Le médecin', 'Le facteur', 'Le peintre']],
        ['Qui distribue le courrier ?', '✉️', 'Le facteur', ['Le facteur', 'Le cuisinier', 'Le pompier']],
        ['Que fait-on à la piscine ?', '🏊', 'On nage', ['On nage', 'On skie', 'On dort']],
        ['Quel animal vit dans une coquille ?', '🐌', 'L’escargot', ['L’escargot', 'Le lion', 'Le singe']],
        ['Où poussent les carottes ?', '🥕', 'Sous la terre', ['Sous la terre', 'Dans les arbres', 'Dans l’eau']],
        ['Quelle couleur obtient-on en mélangeant bleu et jaune ?', '🎨', 'Vert', ['Vert', 'Rose', 'Noir']],
        ['Quelle couleur obtient-on en mélangeant rouge et jaune ?', '🎨', 'Orange', ['Orange', 'Bleu', 'Gris']],
        ['Quel animal donne du lait à la ferme ?', '🥛', 'La vache', ['La vache', 'Le coq', 'Le cheval']],
        ['Combien de roues a une bicyclette ?', '🚲', '2 roues', ['2 roues', '4 roues', '1 roue']]
      ];
      qs.forEach(([p, e, a, opts], i) => {
        out.push(makeChoice(`bms_dec_${i}`, 'Découverte', p, a, opts.filter(x => x !== a), { visualHtml: `<div class="visual-big-emoji">${e}</div>` }));
      });
    } else if (subject === 'logique') {
      const pats = [
        [['🔺', '🔻', '🔺', '🔻'], '🔺', ['🔺', '🔻', '🔵']],
        [['🍎', '🍌', '🍇', '🍎', '🍌'], '🍇', ['🍎', '🍌', '🍇']],
        [['1', '2', '1', '2'], '1', ['1', '2', '3']],
        [['🐱', '🐱', '🐶', '🐱', '🐱'], '🐶', ['🐱', '🐶', '🐸']],
        [['⭐', '⭐', '🌙', '⭐', '⭐'], '🌙', ['⭐', '🌙', '☀️']],
        [['2', '3', '4', '5'], '6', ['4', '6', '8']],
        [['5', '4', '3', '2'], '1', ['0', '1', '6']],
        [['🌸', '🍀', '🌸', '🍀'], '🌸', ['🌸', '🍀', '🍄']],
        [['🔴', '🔴', '🔵', '🔴', '🔴'], '🔵', ['🔴', '🔵', '🟡']],
        [['🚂', '🚃', '🚃', '🚂', '🚃'], '🚃', ['🚂', '🚃', '🚗']],
        [['A', 'B', 'A', 'B'], 'A', ['A', 'B', 'C']],
        [['A', 'B', 'C', 'D'], 'E', ['C', 'E', 'F']],
        [['🧁', '🍦', '🍪', '🧁', '🍦'], '🍪', ['🧁', '🍦', '🍪']],
        [['7', '8', '9'], '10', ['6', '10', '11']]
      ];
      pats.forEach(([seq, ans, ch], i) => {
        out.push({
          key: `bms_pat_${i}`, type: 'sequence', tag: 'Suite logique',
          prompt: 'Complète la suite logique !', sequence: [...seq, '?'],
          options: shuffle(ch).map(c => ({ label: c, value: c })), answer: ans, cols: 3,
          hint: 'Observe ce qui se répète ou augmente.', explanation: `Bravo ! C’était ${ans}.`
        });
      });
      const decks = [
        ['Animaux', ['🐱', '🐶', '🐰', '🐻']], ['Véhicules', ['🚗', '🚂', '✈️', '⛵']],
        ['Formes', ['🔴', '🟦', '🔺', '⭐']], ['Goûter', ['🧁', '🍦', '🍪', '🍓']],
        ['Nature', ['🌸', '🌳', '🍄', '☀️']], ['Mer', ['🐟', '🐬', '🐢', '🦀']],
        ['Chiffres', ['1', '2', '3', '4']]
      ];
      decks.forEach(([name, items], i) => {
        out.push(makeMem(`bms_mem_${i}`, `Mémory ${name}`, `Retrouve les 4 paires : ${name} !`,
          items.map(e => ({ a: { text: e, big: true }, b: { text: e, big: true } })), 4));
      });
    }
    return out;
  }

  function bankGS(subject) {
    const out = [];
    if (subject === 'francais') {
      // All 26 letters initial phoneme
      const initWords = [
        ['AVION', 'A', '✈️'], ['BALLON', 'B', '🎈'], ['CANARD', 'C', '🦆'], ['DAUPHIN', 'D', '🐬'],
        ['ESCARGOT', 'E', '🐌'], ['FUSÉE', 'F', '🚀'], ['GIRAFE', 'G', '🦒'], ['HÉRISSON', 'H', '🦔'],
        ['IGLOO', 'I', '🧊'], ['JARDIN', 'J', '🌻'], ['KANGOUROU', 'K', '🦘'], ['LAPIN', 'L', '🐰'],
        ['MAISON', 'M', '🏠'], ['NUAGE', 'N', '☁️'], ['OURS', 'O', '🐻'], ['POISSON', 'P', '🐟'],
        ['QUATRE', 'Q', '4️⃣'], ['RENARD', 'R', '🦊'], ['SOLEIL', 'S', '☀️'], ['TORTUE', 'T', '🐢'],
        ['USINE', 'U', '🏭'], ['VACHE', 'V', '🐮'], ['WAGON', 'W', '🚃'], ['XYLOPHONE', 'X', '🎵'],
        ['YAOURT', 'Y', '🥛'], ['ZÈBRE', 'Z', '🦓']
      ];
      const allL = initWords.map(x => x[1]);
      initWords.forEach(([w, l, e]) => {
        const dist = shuffle(allL.filter(x => x !== l)).slice(0, 3);
        out.push(makeChoice(`bgs_init_${w}`, 'Son d’attaque', `Par quelle lettre commence « ${w} » ?`,
          { label: l, value: l, html: `<span style="font-size:2.2rem;color:#7c3aed;">${l}</span>` },
          dist.map(d => ({ label: d, value: d, html: `<span style="font-size:2.2rem;color:#7c3aed;">${d}</span>` })),
          { visualHtml: `<div class="visual-big-emoji">${e}</div>`, hint: `Écoute bien le tout premier son de « ${w} ».`, explanation: `${w} commence par ${l}.` }
        ));
      });
      // 20 additional syllable builders
      const builders = [
        ['CANARD', ['CA', 'NARD'], '🦆'], ['PAPA', ['PA', 'PA'], '👨'], ['MAMAN', ['MA', 'MAN'], '👩'],
        ['BANANE', ['BA', 'NANE'], '🍌'], ['TOMATE', ['TO', 'MATE'], '🍅'], ['CAROTTE', ['CA', 'ROTTE'], '🥕'],
        ['BALLON', ['BAL', 'LON'], '🎈'], ['BONBON', ['BON', 'BON'], '🍬'], ['CITRON', ['CI', 'TRON'], '🍋'],
        ['MOUTON', ['MOU', 'TON'], '🐑'], ['COCHON', ['CO', 'CHON'], '🐷'], ['GIRAFE', ['GI', 'RAFE'], '🦒'],
        ['TORTUE', ['TOR', 'TUE'], '🐢'], ['NUAGE', ['NU', 'AGE'], '☁️'], ['CAMION', ['CA', 'MION'], '🚚'],
        ['PIANO', ['PIA', 'NO'], '🎹'], ['RADIS', ['RA', 'DIS'], '🥕'], ['DOMINO', ['DO', 'MI', 'NO'], '🁢'],
        ['PYJAMA', ['PY', 'JA', 'MA'], '🛌'], ['ANIMAL', ['A', 'NI', 'MAL'], '🐾']
      ];
      builders.forEach(([word, parts, e]) => {
        const decoys = shuffle(['LO', 'MU', 'TA', 'RI', 'SO', 'PE', 'FA', 'NI'].filter(s => !parts.includes(s))).slice(0, 2);
        out.push({
          key: `bgs_bld_${word}`, type: 'build_word', tag: 'Construis le mot',
          prompt: 'Assemble les syllabes pour écrire le mot :',
          visualHtml: `<div class="visual-big-emoji">${e}</div>`,
          targetParts: parts, tiles: shuffle([...parts, ...decoys]), answer: word,
          hint: `Le mot a ${parts.length} syllabes et commence par « ${parts[0]} ».`,
          explanation: `Super ! Tu as écrit ${word} !`
        });
      });
      // Rhymes
      const rhymes = [
        ['BATEAU', 'CHAPEAU', ['LAPIN', 'SOLEIL']], ['LAPIN', 'SAPIN', ['MOTO', 'FLEUR']],
        ['CHAT', 'RAT', ['LUNE', 'POMME']], ['MAISON', 'POISSON', ['VELO', 'TORTUE']],
        ['BALLON', 'MOUTON', ['ARBRE', 'FRAISE']], ['SOURIS', 'RADIS', ['AVION', 'ROUGE']],
        ['GÂTEAU', 'CADEAU', ['CANARD', 'NUAGE']], ['MOTO', 'PHOTO', ['BANANE', 'CHIEN']],
        ['LUNE', 'PRUNE', ['CHAT', 'ROBOT']], ['FLEUR', 'CŒUR', ['TRAIN', 'OURS']],
        ['ROI', 'NOIX', ['POMME', 'TIGRE']], ['MAIN', 'PAIN', ['CAROTTE', 'FUSÉE']]
      ];
      rhymes.forEach(([w, ok, dist], i) => {
        out.push(makeChoice(`bgs_rhy_${i}`, 'Rimes', `Quel mot rime avec « ${w} » ?`, ok, dist, {
          hint: `Écoute la fin du mot « ${w} ».`, explanation: `Oui ! ${w} et ${ok} finissent par le même son !`
        }));
      });
      // Uppercase -> Lowercase
      ['A', 'B', 'D', 'E', 'F', 'G', 'H', 'L', 'M', 'N', 'P', 'Q', 'R', 'T'].forEach(u => {
        const low = u.toLowerCase();
        const dist = shuffle('abdefghlmnpqrt'.split('').filter(x => x !== low)).slice(0, 3);
        out.push(makeChoice(`bgs_ul_${u}`, 'Maj / min', `Quelle est la minuscule de « ${u} » ?`, low, dist, {
          visualHtml: `<div class="visual-word-highlight" style="font-size:2.6rem;">${u}</div>`,
          cols: 4, hint: `Cherche la petite lettre qui correspond à ${u}.`, explanation: `${u} s’écrit ${low} en minuscule.`
        }));
      });
    } else if (subject === 'decouverte') {
      const qs = [
        ['Quel jour vient après mardi ?', '📅', 'Mercredi', ['Mercredi', 'Jeudi', 'Lundi']],
        ['Quel jour vient après mercredi ?', '📅', 'Jeudi', ['Jeudi', 'Samedi', 'Mardi']],
        ['Quel jour vient après jeudi ?', '📅', 'Vendredi', ['Vendredi', 'Dimanche', 'Lundi']],
        ['Quel jour vient après samedi ?', '📅', 'Dimanche', ['Dimanche', 'Mardi', 'Jeudi']],
        ['Quel jour vient après dimanche ?', '📅', 'Lundi', ['Lundi', 'Mercredi', 'Vendredi']],
        ['Quel jour vient avant mardi ?', '📅', 'Lundi', ['Lundi', 'Jeudi', 'Samedi']],
        ['Combien de saisons y a-t-il dans une année ?', '🌍', '4 saisons', ['4 saisons', '2 saisons', '7 saisons']],
        ['Quelle saison est juste après l’hiver ?', '🌷', 'Le printemps', ['Le printemps', 'L’automne', 'L’été']],
        ['Quelle saison est juste après le printemps ?', '☀️', 'L’été', ['L’été', 'L’hiver', 'L’automne']],
        ['Quelle saison est juste après l’été ?', '🍂', 'L’automne', ['L’automne', 'Le printemps', 'L’hiver']],
        ['Quelle saison est juste après l’automne ?', '❄️', 'L’hiver', ['L’hiver', 'L’été', 'Le printemps']],
        ['Que mange-t-on le matin au réveil ?', '🥐', 'Le petit-déjeuner', ['Le petit-déjeuner', 'Le dîner', 'Le goûter']],
        ['Qu’est-ce qui flotte sur l’eau ?', '💧', 'Un bateau en bois', ['Un bateau en bois', 'Un gros caillou', 'Une clé en métal']],
        ['Qu’est-ce qui coule au fond de l’eau ?', '💧', 'Un caillou', ['Un caillou', 'Une plume', 'Un bouchon en liège']],
        ['Dans quelle poubelle met-on une bouteille en plastique ?', '♻️', 'La poubelle de tri (jaune)', ['La poubelle de tri (jaune)', 'Par terre', 'Dans l’herbe']],
        ['La chenille se transforme en…', '🌿', 'Papillon', ['Papillon', 'Escargot', 'Oiseau']],
        ['Le têtard grandit pour devenir…', '💧', 'Une grenouille', ['Une grenouille', 'Un poisson', 'Un serpent']],
        ['Quel animal porte sa maison sur son dos ?', '🌿', 'L’escargot', ['L’escargot', 'Le renard', 'Le cheval']],
        ['Quel oiseau ne sait pas voler et nage très bien ?', '🧊', 'Le manchot', ['Le manchot', 'L’aigle', 'Le pigeon']],
        ['Quel est le plus grand océan ou étendue d’eau ?', '🌍', 'La mer / l’océan', ['La mer / l’océan', 'Une flaque', 'Une baignoire']],
        ['Qu’y a-t-il au centre d’une pomme ?', '🍎', 'Des pépins', ['Des pépins', 'Du sable', 'Des plumes']],
        ['Avec quel sens touche-t-on un pull tout doux ?', '🧸', 'Le toucher', ['Le toucher', 'L’ouïe', 'La vue']],
        ['Quel animal dort la tête en bas ?', '🌙', 'La chauve-souris', ['La chauve-souris', 'La vache', 'Le canard']],
        ['Quelle partie de l’arbre boit l’eau dans la terre ?', '🌳', 'Les racines', ['Les racines', 'Les feuilles', 'Les branches']],
        ['Combien de pattes a une araignée ?', '🕷️', '8 pattes', ['8 pattes', '2 pattes', '4 pattes']],
        ['Combien de pattes a une coccinelle ?', '🐞', '6 pattes', ['6 pattes', '2 pattes', '10 pattes']],
        ['Quel animal est un mammifère qui nage ?', '🌊', 'Le dauphin', ['Le dauphin', 'Le crabe', 'La crevette']],
        ['Que faut-il faire avant de manger ?', '🧼', 'Se laver les mains', ['Se laver les mains', 'Courir vite', 'Regarder la télé']]
      ];
      qs.forEach(([p, e, a, opts], i) => {
        out.push(makeChoice(`bgs_dec_${i}`, 'Découverte', p, a, opts.filter(x => x !== a), { visualHtml: `<div class="visual-big-emoji">${e}</div>` }));
      });
    } else if (subject === 'logique') {
      const pats = [
        [['🔴', '🔵', '🔵', '🔴', '🔵'], '🔵', ['🔴', '🔵', '🟡']],
        [['▲', '▲', '●', '▲', '▲'], '●', ['▲', '●', '■']],
        [['🐱', '🐶', '🐰', '🐱', '🐶'], '🐰', ['🐱', '🐶', '🐰']],
        [['A', 'C', 'E', 'G'], 'I', ['H', 'I', 'J']],
        [['2', '4', '2', '4'], '2', ['2', '4', '6']],
        [['🍎', '🍏', '🍎', '🍏'], '🍎', ['🍎', '🍏', '🍌']],
        [['🌞', '⭐', '🌙', '🌞', '⭐'], '🌙', ['🌞', '⭐', '🌙']],
        [['1', '2', '3', '1', '2'], '3', ['1', '2', '3']]
      ];
      pats.forEach(([seq, ans, ch], i) => {
        out.push({
          key: `bgs_pat_${i}`, type: 'sequence', tag: 'Suite logique',
          prompt: 'Trouve ce qui complète la suite !', sequence: [...seq, '?'],
          options: shuffle(ch).map(c => ({ label: c, value: c })), answer: ans, cols: 3,
          hint: 'Repère le motif qui se répète.', explanation: `Bravo ! C’était ${ans}.`
        });
      });
      const decks = [
        ['Lettres D-G', [['D', 'd'], ['E', 'e'], ['F', 'f'], ['G', 'g']]],
        ['Lettres L-P', [['L', 'l'], ['N', 'n'], ['P', 'p'], ['S', 's']]],
        ['Nombres 1-4', [['1', '•'], ['2', '••'], ['3', '•••'], ['4', '••••']]],
        ['Mots & Images', [['CHAT', '🐱'], ['SOLEIL', '☀️'], ['POMME', '🍎'], ['VÉLO', '🚲']]],
        ['Animaux & Bébés', [['Vache', 'Veau'], ['Chat', 'Chaton'], ['Chien', 'Chiot'], ['Poule', 'Poussin']]],
        ['Contraires', [['Grand', 'Petit'], ['Jour', 'Nuit'], ['Chaud', 'Froid'], ['Haut', 'Bas']]],
        ['Petites sommes', [['1+1', '2'], ['2+1', '3'], ['2+2', '4'], ['3+2', '5']]]
      ];
      decks.forEach(([name, pairs], i) => {
        out.push(makeMem(`bgs_mem_${i}`, `Mémory ${name}`, `Associe les 4 paires : ${name} !`,
          pairs.map(([a, b]) => ({ a: { text: a, big: a.length <= 2 }, b: { text: b, big: b.length <= 4 } })), 4));
      });
    }
    return out;
  }

  window.Adilou.Content.BankMaternelle = {
    getPool(level, subject) {
      if (level === 'PS') return bankPS(subject);
      if (level === 'MS') return bankMS(subject);
      return bankGS(subject);
    }
  };
})();
