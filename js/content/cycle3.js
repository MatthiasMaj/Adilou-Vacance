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

  function genCM1(subject) {
    const SVG = window.Adilou.SVG;
    const pool = [];

    if (subject === 'francais') {
      const qs = [
        { q: 'Complète : « Il ___ un joli vélo. »', a: 'a', opts: ['a', 'à'], tag: 'Homophones', h: 'Peut-on remplacer par « avait » ? Oui !' },
        { q: 'Complète : « Les oiseaux ___ sur la branche. »', a: 'sont', opts: ['son', 'sont'], tag: 'Homophones', h: 'Peut-on remplacer par « étaient » ? Oui !' },
        { q: 'Complète : « Le chat ___ le chien jouent. »', a: 'et', opts: ['et', 'est'], tag: 'Homophones', h: 'Peut-on remplacer par « et puis » ?' },
        { q: 'Complète : « ___ partons en vacances demain ! »', a: 'On', opts: ['On', 'Ont'], tag: 'Homophones', h: 'On peut dire « il » ou « nous ».' },
        { q: 'Quel est le passé composé de « manger » avec « nous » ?', a: 'nous avons mangé', opts: ['nous avons mangé', 'nous mangions', 'nous mangerons'], tag: 'Passé composé', h: 'Auxiliaire avoir au présent + participe passé.' },
        { q: 'Accorde : « Les jolies fleurs ___ dans le jardin. »', a: 'poussent', opts: ['pousse', 'pousses', 'poussent'], tag: 'Accord S-V', h: 'Le sujet « Les jolies fleurs » est au pluriel (elles).' },
        { q: 'Complète : « ___ habite ton cousin ? »', a: 'Où', opts: ['Ou', 'Où'], tag: 'Homophones', h: 'Quand il s’agit d’un lieu, on met un accent.' }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `cm1_fr_${i}`,
          type: 'choice',
          tag: item.tag,
          prompt: item.q,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: item.opts.length,
          hint: item.h,
          explanation: `Bravo ! La bonne réponse est « ${item.a} ».`
        });
      });
    } else if (subject === 'maths') {
      // Visual fractions
      const fracs = [
        { n: 1, d: 2, label: '1/2' },
        { n: 1, d: 4, label: '1/4' },
        { n: 3, d: 4, label: '3/4' },
        { n: 2, d: 3, label: '2/3' },
        { n: 3, d: 5, label: '3/5' },
        { n: 5, d: 8, label: '5/8' }
      ];
      shuffle(fracs).slice(0, 3).forEach(f => {
        const others = shuffle(fracs.filter(x => x.label !== f.label)).slice(0, 3);
        pool.push({
          key: `cm1_frac_${f.n}_${f.d}`,
          type: 'choice',
          tag: 'Fractions',
          prompt: 'Quelle fraction est coloriée en orange ?',
          visualHtml: SVG.renderFractionPie(f.n, f.d, 152, '#f97316'),
          options: shuffle([f, ...others]).map(x => ({ label: x.label, value: x.label })),
          answer: f.label,
          cols: 4,
          hint: `Compte les parts orange (${f.n}) sur le nombre total de parts (${f.d}).`,
          explanation: `Exact ! Il y a ${f.n} part(s) sur ${f.d}, donc ${f.label}.`
        });
      });

      // Exact division
      const divs = [[36, 4], [48, 6], [56, 8], [45, 5], [63, 7]];
      const [da, db] = shuffle(divs)[0];
      pool.push({
        key: `cm1_div_${da}_${db}`,
        type: 'input_num',
        tag: 'Division',
        prompt: 'Calcule le quotient exact !',
        visualHtml: `<div class="visual-equation">${da} ÷ ${db} = ?</div>`,
        answer: String(da / db),
        hint: `Cherche dans la table de ${db} ce qui donne ${da}.`,
        explanation: `Bravo ! ${da} ÷ ${db} = ${da / db} car ${db} × ${da / db} = ${da}.`
      });

      // Intro to decimals
      pool.push({
        key: 'cm1_dec_1',
        type: 'choice',
        tag: 'Décimaux',
        prompt: 'Quel nombre décimal est égal à 1/2 ?',
        options: shuffle(['0,5', '0,2', '1,2', '0,25']).map(o => ({ label: o, value: o })),
        answer: '0,5',
        cols: 4,
        hint: 'Partage 1 en deux parts égales !',
        explanation: 'Oui ! 1/2 = 0,5.'
      });

      pool.push({
        key: 'cm1_dec_2',
        type: 'input_num',
        allowComma: true,
        tag: 'Décimaux',
        prompt: 'Calcule : 2,5 + 1,5 = ?',
        visualHtml: `<div class="visual-equation">2,5 + 1,5 = ?</div>`,
        answer: '4',
        hint: '0,5 + 0,5 font 1 entier !',
        explanation: '2,5 + 1,5 = 4 !'
      });
    } else if (subject === 'decouverte') {
      const qs = [
        { q: 'Quel fleuve traverse Paris ?', e: '🗼', a: 'La Seine', opts: ['La Seine', 'Le Rhône', 'La Loire'], tag: 'Géographie' },
        { q: 'Quelle est la plus grande chaîne de montagnes entre la France et l’Italie ?', e: '🏔️', a: 'Les Alpes', opts: ['Les Alpes', 'Les Pyrénées', 'Les Vosges'], tag: 'Géographie' },
        { q: 'Quelle période historique vient juste après la Préhistoire ?', e: '🏺', a: 'L’Antiquité', opts: ['L’Antiquité', 'Le Moyen Âge', 'Les Temps modernes'], tag: 'Histoire' },
        { q: 'Quel célèbre monument de l’Antiquité trouve-t-on à Rome ?', e: '🏛️', a: 'Le Colisée', opts: ['Le Colisée', 'La Tour Eiffel', 'Le Louvre'], tag: 'Histoire' },
        { q: 'Quel est le fleuve le plus long de France ?', e: '🌊', a: 'La Loire', opts: ['La Loire', 'La Seine', 'La Garonne'], tag: 'Géographie' },
        { q: 'Au Moyen Âge, qui vivait dans un château fort ?', e: '🏰', a: 'Le seigneur', opts: ['Le seigneur', 'Le pharaon', 'Le président'], tag: 'Histoire' }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `cm1_dec_${i}`,
          type: 'choice',
          tag: item.tag,
          prompt: item.q,
          visualHtml: `<div class="visual-big-emoji">${item.e}</div>`,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: 'Repense aux repères d’histoire et de géographie de France.',
          explanation: `Super ! La bonne réponse est : ${item.a}.`
        });
      });
    } else {
      const seqs = [
        { seq: ['0,5', '1', '1,5', '2'], ans: '2,5', choices: ['2,2', '2,5', '3'] },
        { seq: ['3', '9', '27', '81'], ans: '243', choices: ['162', '243', '180'] },
        { seq: ['7', '14', '21', '28'], ans: '35', choices: ['32', '35', '42'] },
        { seq: ['100', '50', '25'], ans: '12,5', choices: ['10', '12,5', '15'] }
      ];
      seqs.forEach((s, i) => {
        pool.push({
          key: `cm1_seq_${i}`,
          type: 'sequence',
          tag: 'Suite logique',
          prompt: 'Trouve la logique et complète la suite !',
          sequence: [...s.seq, '?'],
          options: shuffle(s.choices).map(c => ({ label: c, value: c })),
          answer: s.ans,
          cols: 3,
          hint: 'Vérifie si on multiplie, divise ou ajoute un même nombre.',
          explanation: `Bravo ! C’était bien ${s.ans}.`
        });
      });
      pool.push({
        key: 'cm1_mem_1',
        type: 'memory',
        tag: 'Mémory Fractions',
        prompt: 'Associe chaque fraction à son écriture décimale !',
        cols: 4,
        pairs: [
          { a: { text: '1/2' }, b: { text: '0,5' } },
          { a: { text: '1/4' }, b: { text: '0,25' } },
          { a: { text: '3/4' }, b: { text: '0,75' } },
          { a: { text: '1/10' }, b: { text: '0,1' } }
        ],
        hint: 'Un quart = 0,25 ; un demi = 0,5.',
        explanation: 'Tu gères les fractions comme un pro !'
      });
    }

    return pool;
  }

  function genCM2(subject) {
    const SVG = window.Adilou.SVG;
    const pool = [];

    if (subject === 'francais') {
      const qs = [
        { q: 'Dans « Léa mange une pomme », quelle est la fonction de « une pomme » ?', a: 'COD', opts: ['Sujet', 'COD', 'CC de lieu'], tag: 'Analyse', h: 'Pose la question : Léa mange quoi ?' },
        { q: 'Dans « Nous allons au cinéma », quelle est la fonction de « au cinéma » ?', a: 'CC de lieu', opts: ['COD', 'CC de lieu', 'CC de temps'], tag: 'Analyse', h: 'Pose la question : nous allons où ?' },
        { q: 'Accorde : « Elles sont ___ en vacances. » (partir)', a: 'parties', opts: ['parti', 'partis', 'parties'], tag: 'Participe passé', h: 'Avec l’auxiliaire « être », on accorde avec le sujet « Elles ».' },
        { q: 'Quel est le passé simple de « parler » à la 3e personne du singulier ?', a: 'il parla', opts: ['il parlait', 'il parla', 'il parlera'], tag: 'Passé simple', h: 'Les verbes en -er font -a à « il/elle » au passé simple.' },
        { q: 'Dans « Il offre un cadeau à sa mère », « à sa mère » est un…', a: 'COI', opts: ['COD', 'COI', 'Sujet'], tag: 'Analyse', h: 'Il offre un cadeau à qui ? (introduit par « à »)' },
        { q: 'Quel temps est utilisé dans « Elle avait fini son dessin » ?', a: 'Plus-que-parfait', opts: ['Passé composé', 'Plus-que-parfait', 'Imparfait'], tag: 'Conjugaison', h: 'Auxiliaire à l’imparfait + participe passé.' },
        { q: 'Quel est le synonyme de « courageux » ?', a: 'brave', opts: ['timide', 'brave', 'paresseux'], tag: 'Vocabulaire', h: 'Un synonyme a presque le même sens.' }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `cm2_fr_${i}`,
          type: 'choice',
          tag: item.tag,
          prompt: item.q,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: item.h,
          explanation: `Excellent ! La bonne réponse est « ${item.a} ».`
        });
      });
    } else if (subject === 'maths') {
      // Rectangle area
      const rw = 6 + Math.floor(Math.random() * 6);
      const rh = 3 + Math.floor(Math.random() * 4);
      pool.push({
        key: `cm2_area_${rw}_${rh}`,
        type: 'input_num',
        tag: 'Aire',
        prompt: 'Calcule l’AIRE de ce rectangle (en cm²).',
        visualHtml: SVG.renderGeometryFigure('rect', rw, rh, 'cm'),
        unit: 'cm²',
        answer: String(rw * rh),
        hint: 'Aire du rectangle = Longueur × largeur.',
        explanation: `Bravo ! ${rw} × ${rh} = ${rw * rh} cm².`
      });

      // Percentages
      const pcts = [
        { p: 50, v: 80, a: 40 },
        { p: 25, v: 100, a: 25 },
        { p: 10, v: 70, a: 7 },
        { p: 50, v: 120, a: 60 },
        { p: 25, v: 40, a: 10 }
      ];
      const pq = shuffle(pcts)[0];
      pool.push({
        key: `cm2_pct_${pq.p}_${pq.v}`,
        type: 'input_num',
        tag: 'Pourcentages',
        prompt: `Calcule ${pq.p} % de ${pq.v}.`,
        visualHtml: `<div class="visual-equation">${pq.p} % de ${pq.v} = ?</div>`,
        answer: String(pq.a),
        hint: pq.p === 50 ? '50 % c’est la moitié !' : pq.p === 25 ? '25 % c’est le quart (÷ 4) !' : '10 % c’est ÷ 10 !',
        explanation: `Parfait ! ${pq.p} % de ${pq.v} = ${pq.a}.`
      });

      // Unit conversion
      const convs = [
        { q: 'Convertis 3,5 km en mètres :', a: '3500', u: 'm', h: '1 km = 1 000 m.' },
        { q: 'Convertis 2,4 kg en grammes :', a: '2400', u: 'g', h: '1 kg = 1 000 g.' },
        { q: 'Convertis 1,5 L en centilitres :', a: '150', u: 'cL', h: '1 L = 100 cL.' },
        { q: 'Combien de minutes dans 2 h 30 ?', a: '150', u: 'min', h: '1 h = 60 min, donc 2 h = 120 min.' }
      ];
      const cv = shuffle(convs)[0];
      pool.push({
        key: `cm2_conv_${cv.a}_${cv.u}`,
        type: 'input_num',
        tag: 'Conversions',
        prompt: cv.q,
        unit: cv.u,
        answer: cv.a,
        hint: cv.h,
        explanation: `Exact ! La réponse est ${cv.a} ${cv.u}.`
      });

      // Decimal multiplication/addition
      pool.push({
        key: 'cm2_dec_mul',
        type: 'input_num',
        allowComma: true,
        tag: 'Décimaux',
        prompt: 'Calcule : 4,5 × 10 = ?',
        visualHtml: `<div class="visual-equation">4,5 × 10 = ?</div>`,
        answer: '45',
        hint: 'Pour multiplier par 10, on décale la virgule d’un rang vers la droite.',
        explanation: '4,5 × 10 = 45 !'
      });

      // Proportionality
      pool.push({
        key: 'cm2_prop',
        type: 'input_num',
        tag: 'Proportionnalité',
        prompt: '3 cahiers coûtent 6 €. Combien coûtent 5 cahiers ?',
        unit: '€',
        answer: '10',
        hint: 'Trouve d’abord le prix d’un seul cahier (6 ÷ 3).',
        explanation: '1 cahier coûte 2 €, donc 5 cahiers coûtent 10 € !'
      });

      // Fraction pie
      pool.push({
        key: 'cm2_frac_pie',
        type: 'choice',
        tag: 'Fractions',
        prompt: 'Quelle fraction équivaut à la zone coloriée ?',
        visualHtml: SVG.renderFractionPie(3, 4, 148, '#6366f1'),
        options: shuffle(['3/4 (0,75)', '1/4 (0,25)', '1/2 (0,5)', '2/3 (0,66)']).map(o => ({ label: o, value: o })),
        answer: '3/4 (0,75)',
        cols: 2,
        hint: '3 parts coloriées sur 4 parts au total.',
        explanation: 'Bravo ! 3/4 = 0,75 = 75 %.'
      });
    } else if (subject === 'decouverte') {
      const qs = [
        { q: 'Quelle est la capitale de l’Espagne ?', e: '🇪🇸', a: 'Madrid', opts: ['Madrid', 'Lisbonne', 'Rome'], tag: 'Europe' },
        { q: 'Quelle est la capitale de l’Italie ?', e: '🇮🇹', a: 'Rome', opts: ['Rome', 'Milan', 'Athènes'], tag: 'Europe' },
        { q: 'En quelle année a eu lieu la Révolution française ?', e: '🇫🇷', a: '1789', opts: ['1789', '1515', '1945'], tag: 'Histoire' },
        { q: 'Quel roi a fait construire le château de Versailles ?', e: '👑', a: 'Louis XIV', opts: ['Louis XIV', 'Charlemagne', 'Napoléon'], tag: 'Histoire' },
        { q: 'Quel organe pompe le sang dans tout notre corps ?', e: '❤️', a: 'Le cœur', opts: ['Le cœur', 'Les poumons', 'L’estomac'], tag: 'Sciences' },
        { q: 'Quelle source d’énergie est renouvelable ?', e: '🌬️', a: 'L’énergie éolienne', opts: ['L’énergie éolienne', 'Le charbon', 'Le pétrole'], tag: 'Sciences' }
      ];
      qs.forEach((item, i) => {
        pool.push({
          key: `cm2_dec_${i}`,
          type: 'choice',
          tag: item.tag,
          prompt: item.q,
          visualHtml: `<div class="visual-big-emoji">${item.e}</div>`,
          options: shuffle(item.opts).map(o => ({ label: o, value: o })),
          answer: item.a,
          cols: 3,
          hint: 'Mobilise tes connaissances de CM2 !',
          explanation: `Bravo ! C’est bien : ${item.a}.`
        });
      });
    } else {
      const seqs = [
        { seq: ['1', '4', '9', '16'], ans: '25', choices: ['20', '24', '25'] },
        { seq: ['2', '6', '18', '54'], ans: '162', choices: ['108', '162', '144'] },
        { seq: ['1', '1', '2', '3', '5'], ans: '8', choices: ['7', '8', '9'] },
        { seq: ['120', '60', '30', '15'], ans: '7,5', choices: ['5', '7,5', '10'] }
      ];
      seqs.forEach((s, i) => {
        pool.push({
          key: `cm2_seq_${i}`,
          type: 'sequence',
          tag: 'Énigme logique',
          prompt: 'Découvre la règle mathématique et trouve le nombre manquant !',
          sequence: [...s.seq, '?'],
          options: shuffle(s.choices).map(c => ({ label: c, value: c })),
          answer: s.ans,
          cols: 3,
          hint: 'Observe les carrés, la somme des deux précédents, ou ×3 / ÷2 !',
          explanation: `Super esprit logique ! La réponse était ${s.ans}.`
        });
      });
      pool.push({
        key: 'cm2_mem_1',
        type: 'memory',
        tag: 'Mémory Europe',
        prompt: 'Associe chaque pays européen à sa capitale !',
        cols: 4,
        pairs: [
          { a: { text: 'France' }, b: { text: 'Paris' } },
          { a: { text: 'Espagne' }, b: { text: 'Madrid' } },
          { a: { text: 'Italie' }, b: { text: 'Rome' } },
          { a: { text: 'Allemagne' }, b: { text: 'Berlin' } },
          { a: { text: 'Portugal' }, b: { text: 'Lisbonne' } }
        ],
        hint: 'Souviens-toi de la géographie de l’Europe !',
        explanation: 'Bravo ! Tu connais l’Europe sur le bout des doigts !'
      });
      // Adjust grid cols for 5 pairs = 10 cards
      pool[pool.length - 1].cols = 5;
    }

    return pool;
  }

  window.Adilou.Content.cycle3 = {
    getPool(level, subject) {
      if (level === 'CM1') return genCM1(subject);
      return genCM2(subject);
    }
  };
})();
