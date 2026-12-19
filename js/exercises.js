window.Adilou = window.Adilou || {};

window.Adilou.Exercises = {
  state: null,

  getFullPool(level, subject) {
    const cycle = window.Adilou.Config.getLevel(level).cycle;
    let raw = [];
    if (cycle === 'maternelle') {
      raw = raw.concat(window.Adilou.Content.maternelle?.getPool(level, subject) || []);
      raw = raw.concat(window.Adilou.Content.BankMaternelle?.getPool(level, subject) || []);
    } else if (cycle === 'cycle2') {
      raw = raw.concat(window.Adilou.Content.cycle2?.getPool(level, subject) || []);
      raw = raw.concat(window.Adilou.Content.BankCycle2?.getPool(level, subject) || []);
    } else {
      raw = raw.concat(window.Adilou.Content.cycle3?.getPool(level, subject) || []);
      raw = raw.concat(window.Adilou.Content.BankCycle3?.getPool(level, subject) || []);
    }
    raw = raw.concat(window.Adilou.Content.Generators?.getPool(level, subject) || []);

    // Deduplicate by key preserving order
    const seen = new Set();
    const unique = [];
    for (const q of raw) {
      if (!q || !q.key || seen.has(q.key)) continue;
      seen.add(q.key);
      unique.push(q);
    }
    return unique;
  },

  getQuestions(level, subject, count = 5) {
    const pool = this.getFullPool(level, subject);
    const seenList = window.Adilou.Storage.getSeenKeys(level, subject);
    const seenSet = new Set(seenList);

    const shuffle = (arr) => {
      const a = arr.slice();
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const memoryAll = pool.filter(q => q.type === 'memory');
    const othersAll = pool.filter(q => q.type !== 'memory');

    const unseenOthers = shuffle(othersAll.filter(q => !seenSet.has(q.key)));
    const seenOthers = shuffle(othersAll.filter(q => seenSet.has(q.key)));

    const limit = (subject === 'logique' && memoryAll.length > 0) ? count - 1 : count;
    const chosen = [];
    const usedTags = new Set();

    // First pass: prefer unseen questions with diverse tags
    for (const q of unseenOthers) {
      if (chosen.length >= limit) break;
      if (!usedTags.has(q.tag)) {
        chosen.push(q);
        usedTags.add(q.tag);
      }
    }
    // Second pass: remaining unseen questions
    for (const q of unseenOthers) {
      if (chosen.length >= limit) break;
      if (!chosen.includes(q)) chosen.push(q);
    }
    // Reset seenKeys once exhausted & fill remainder
    if (chosen.length < limit) {
      window.Adilou.Storage.resetSeenKeys(level, subject);
      for (const q of seenOthers) {
        if (chosen.length >= limit) break;
        if (!chosen.includes(q)) chosen.push(q);
      }
    }

    // Rotate through unseen Memory decks in Logique
    if (subject === 'logique' && memoryAll.length > 0) {
      const unseenMem = shuffle(memoryAll.filter(m => !seenSet.has(m.key)));
      const pick = unseenMem.length > 0 ? unseenMem[0] : shuffle(memoryAll)[0];
      chosen.push(pick);
    } else if (chosen.length < count) {
      for (const m of shuffle(memoryAll)) {
        if (chosen.length >= count) break;
        chosen.push(m);
      }
    }

    return chosen;
  },

  start(subjectId) {
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!profile) return;
    const levelId = profile.level;
    const questions = this.getQuestions(levelId, subjectId, 5);

    this.state = {
      level: levelId,
      subject: subjectId,
      questions,
      index: 0,
      firstTryCorrect: 0,
      wrongOnCurrent: false,
      answeredCurrent: false,
      showHint: false,
      countTaps: 0,
      countedSet: new Set(),
      builtParts: [],
      usedTileIndices: new Set(),
      inputBuffer: '',
      memCards: [],
      memFlipped: [],
      memLocked: false,
      memMatched: 0,
      memTries: 0
    };

    window.Adilou.App.showScreen('exercise');
    this.render();
  },

  current() {
    if (!this.state) return null;
    return this.state.questions[this.state.index] || null;
  },

  render() {
    const container = document.getElementById('screen-exercise');
    const q = this.current();
    if (!container || !q) return;

    const profile = window.Adilou.Storage.getActiveProfile();
    const avatar = window.Adilou.Config.getAvatar(profile.avatar);
    const subj = window.Adilou.Config.getSubject(this.state.subject);
    const level = window.Adilou.Config.getLevel(this.state.level);

    // Prepare memory deck once per question
    if (q.type === 'memory' && this.state.memCards.length === 0) {
      const deck = [];
      q.pairs.forEach((p, pairId) => {
        deck.push({ id: `${pairId}_a`, pairId, text: p.a.text, big: !!p.a.big });
        deck.push({ id: `${pairId}_b`, pairId, text: p.b.text, big: !!p.b.big });
      });
      for (let i = deck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [deck[i], deck[j]] = [deck[j], deck[i]];
      }
      this.state.memCards = deck;
      this.state.memFlipped = [];
      this.state.memLocked = false;
      this.state.memMatched = 0;
      this.state.memTries = 0;
    }

    const dotsHtml = this.state.questions.map((_, i) => {
      let cls = 'progress-dot';
      let icon = i + 1;
      if (i < this.state.index) { cls += ' done'; icon = '⭐'; }
      else if (i === this.state.index) { cls += ' current'; }
      return `<span class="${cls}">${icon}</span>`;
    }).join('');

    const mood = this.state.answeredCurrent
      ? 'celebrating'
      : (this.state.showHint ? 'thinking' : 'happy');

    let visualSection = '';
    if (q.visualHtml) {
      visualSection = `<div class="exercise-visual">${q.visualHtml}</div>`;
    } else if (q.type === 'count') {
      let itemsHtml = '';
      for (let i = 0; i < q.countTotal; i++) {
        const isCounted = this.state.countedSet.has(i);
        itemsHtml += `
          <button type="button" class="count-item ${isCounted ? 'counted' : ''}" data-count-idx="${i}" aria-label="Objet ${i + 1}">
            ${q.countEmoji}
            ${isCounted ? `<span class="count-badge">✓</span>` : ''}
          </button>`;
      }
      visualSection = `
        <div class="exercise-visual" style="flex-direction:column;">
          <div class="count-grid">${itemsHtml}</div>
          <div style="font-weight:800;color:#0369a1;font-size:1rem;">
            Tu as touché : <span id="count-tally">${this.state.countedSet.size}</span> ${q.countEmoji}
          </div>
        </div>`;
    } else if (q.type === 'sequence') {
      visualSection = `
        <div class="exercise-visual">
          <div class="sequence-row">
            ${q.sequence.map(s => `<div class="seq-slot ${s === '?' ? 'mystery' : ''}">${s}</div>`).join('')}
          </div>
        </div>`;
    }

    let interactionHtml = '';
    if (q.type === 'choice' || q.type === 'count' || q.type === 'sequence') {
      const colsCls = q.cols === 4 ? 'cols-4' : (q.cols === 3 ? 'cols-3' : '');
      const cycleCls = level.cycle === 'maternelle' ? 'cycle-maternelle' : '';
      interactionHtml = `
        <div class="choices-grid ${colsCls} ${cycleCls}" id="choices-grid">
          ${q.options.map((opt, idx) => `
            <button type="button" class="choice-btn" data-choice-idx="${idx}" ${this.state.answeredCurrent ? 'disabled' : ''}>
              ${opt.html ? opt.html : (opt.emoji ? `<span class="choice-emoji">${opt.emoji}</span>` : '')}
              ${opt.label ? `<span>${opt.label}</span>` : ''}
            </button>
          `).join('')}
        </div>`;
    } else if (q.type === 'build_word') {
      const slots = q.targetParts.map((_, i) => {
        const val = this.state.builtParts[i] || '';
        return `<div class="word-slot ${val ? 'filled' : ''}">${val || '?'}</div>`;
      }).join('');
      const tiles = q.tiles.map((t, i) => `
        <button type="button" class="syllable-tile ${this.state.usedTileIndices.has(i) ? 'used' : ''}" data-tile-idx="${i}" ${this.state.usedTileIndices.has(i) || this.state.answeredCurrent ? 'disabled' : ''}>
          ${t}
        </button>
      `).join('');
      interactionHtml = `
        <div class="word-slots">${slots}</div>
        <div class="tiles-pool">${tiles}</div>
        <div class="builder-actions">
          <button type="button" class="btn btn-cream" id="btn-word-reset" ${this.state.answeredCurrent ? 'disabled' : ''}>↩️ Effacer</button>
          <button type="button" class="btn btn-green" id="btn-word-check" ${this.state.builtParts.length !== q.targetParts.length || this.state.answeredCurrent ? 'disabled' : ''}>✅ Valider</button>
        </div>`;
    } else if (q.type === 'input_num') {
      const keys = ['7', '8', '9', '4', '5', '6', '1', '2', '3', q.allowComma ? ',' : '0', '0', 'DEL'];
      interactionHtml = `
        <div class="numpad-wrap">
          <div class="numpad-display">
            <span id="numpad-val">${this.state.inputBuffer || '—'}</span>
            ${q.unit ? `<span class="numpad-unit">${q.unit}</span>` : ''}
          </div>
          <div class="numpad-grid">
            ${keys.filter((k, idx) => !(k === '0' && !q.allowComma && idx === 10)).map(k => {
              if (k === 'DEL') {
                return `<button type="button" class="num-key key-del" data-numkey="DEL" aria-label="Effacer">⌫</button>`;
              }
              return `<button type="button" class="num-key" data-numkey="${k}">${k}</button>`;
            }).join('')}
          </div>
          <button type="button" class="btn btn-green btn-lg" id="btn-num-check" ${!this.state.inputBuffer || this.state.answeredCurrent ? 'disabled' : ''}>✅ Valider</button>
        </div>`;
    } else if (q.type === 'memory') {
      const colsCls = q.cols === 5 ? 'cols-5' : (q.cols === 3 ? 'cols-3' : 'cols-4');
      interactionHtml = `
        <div class="memory-meta">
          <span>Paires trouvées : <strong>${this.state.memMatched} / ${q.pairs.length}</strong></span>
          <span>Essais : <strong>${this.state.memTries}</strong></span>
        </div>
        <div class="memory-grid ${colsCls}">
          ${this.state.memCards.map((c, idx) => `
            <button type="button" class="mem-card" data-mem-idx="${idx}" aria-label="Carte ${idx + 1}">
              <div class="mem-inner">
                <div class="mem-face mem-back">✨</div>
                <div class="mem-face mem-front ${c.big ? 'big-symbol' : ''}">${c.text}</div>
              </div>
            </button>
          `).join('')}
        </div>`;
    }

    let feedbackHtml = '';
    if (this.state.answeredCurrent) {
      const isLast = this.state.index >= this.state.questions.length - 1;
      feedbackHtml = `
        <div class="feedback-banner success">
          <span>🎉 ${q.explanation}</span>
          <button type="button" class="btn btn-green" id="btn-next-q">
            ${isLast ? 'Ouvrir le coffre ! 🎁' : 'Question suivante ➡️'}
          </button>
        </div>`;
    } else if (this.state.showHint) {
      feedbackHtml = `
        <div class="feedback-banner hint">
          <span>💡 <strong>Indice d’Adilou :</strong> ${q.hint}</span>
        </div>`;
    }

    container.innerHTML = `
      <div class="exercise-wrap">
        <div class="exercise-topbar">
          <button type="button" class="btn btn-cream btn-sm" id="btn-ex-back">⬅️ Village</button>
          <div class="exercise-subject-pill" style="background:${subj.color};">
            <span>${subj.icon}</span>
            <span>${subj.name}</span>
            <span style="opacity:0.85;">• ${level.shortName}</span>
          </div>
          <div class="exercise-progress" aria-label="Progression">
            ${dotsHtml}
          </div>
        </div>

        <div class="exercise-card">
          <div class="exercise-helper-row">
            <div class="exercise-mascot-block">
              ${window.Adilou.Mascot.render(mood, avatar.hat, 'exercise-mascot-svg')}
              <div>
                <span class="exercise-tag">${q.tag}</span>
                <h2 class="exercise-prompt">${q.prompt}</h2>
              </div>
            </div>
            <div class="exercise-tools">
              <button type="button" class="btn btn-yellow btn-sm" id="btn-ex-speak" title="Écouter la consigne">🔊 Écouter</button>
              <button type="button" class="btn btn-purple btn-sm" id="btn-ex-hint" title="Voir un indice">💡 Indice</button>
            </div>
          </div>

          ${visualSection}
          ${interactionHtml}
          ${feedbackHtml}
        </div>
      </div>
    `;

    this.bindEvents(q, level);

    // Auto-speak for Maternelle (PS, MS, GS) on fresh question load
    if (level.autoSpeak && !this.state.answeredCurrent && !this.state.showHint && this.state.countedSet.size === 0 && this.state.builtParts.length === 0) {
      window.Adilou.Audio.speak(q.speakText || q.prompt);
    }
  },

  bindEvents(q) {
    document.getElementById('btn-ex-back')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Village.open();
    });

    document.getElementById('btn-ex-speak')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Audio.speak(q.speakText || q.prompt, true);
    });

    document.getElementById('btn-ex-hint')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.state.showHint = true;
      this.render();
    });

    document.getElementById('btn-next-q')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.nextQuestion();
    });

    // Interactive tap-to-count
    document.querySelectorAll('[data-count-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.countIdx);
        if (this.state.countedSet.has(idx)) return;
        this.state.countedSet.add(idx);
        const n = this.state.countedSet.size;
        btn.classList.add('counted');
        const badge = document.createElement('span');
        badge.className = 'count-badge';
        badge.textContent = n;
        btn.appendChild(badge);
        const tally = document.getElementById('count-tally');
        if (tally) tally.textContent = n;
        window.Adilou.Audio.playPop();
        window.Adilou.Audio.speak(String(n));
      });
    });

    // Multiple choice
    document.querySelectorAll('[data-choice-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.state.answeredCurrent) return;
        const idx = Number(btn.dataset.choiceIdx);
        const opt = q.options[idx];
        if (!opt) return;
        if (opt.value === q.answer) {
          btn.classList.add('correct');
          this.handleCorrect();
        } else {
          btn.classList.add('wrong');
          this.handleWrong();
          setTimeout(() => btn.classList.remove('wrong'), 450);
        }
      });
    });

    // Word builder
    document.querySelectorAll('[data-tile-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.state.answeredCurrent) return;
        const idx = Number(btn.dataset.tileIdx);
        if (this.state.usedTileIndices.has(idx)) return;
        if (this.state.builtParts.length >= q.targetParts.length) return;
        window.Adilou.Audio.playPop();
        this.state.usedTileIndices.add(idx);
        this.state.builtParts.push(q.tiles[idx]);
        this.render();
      });
    });

    document.getElementById('btn-word-reset')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.state.builtParts = [];
      this.state.usedTileIndices.clear();
      this.render();
    });

    document.getElementById('btn-word-check')?.addEventListener('click', () => {
      if (this.state.answeredCurrent) return;
      const attempt = this.state.builtParts.join('');
      if (attempt === q.answer) {
        this.handleCorrect();
      } else {
        this.handleWrong();
        this.state.builtParts = [];
        this.state.usedTileIndices.clear();
        this.render();
      }
    });

    // Number pad
    document.querySelectorAll('[data-numkey]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (this.state.answeredCurrent) return;
        const k = btn.dataset.numkey;
        window.Adilou.Audio.playClick();
        if (k === 'DEL') {
          this.state.inputBuffer = this.state.inputBuffer.slice(0, -1);
        } else if (this.state.inputBuffer.length < 8) {
          if (k === ',' && this.state.inputBuffer.includes(',')) return;
          this.state.inputBuffer += k;
        }
        const disp = document.getElementById('numpad-val');
        if (disp) disp.textContent = this.state.inputBuffer || '—';
        const chk = document.getElementById('btn-num-check');
        if (chk) chk.disabled = !this.state.inputBuffer;
      });
    });

    document.getElementById('btn-num-check')?.addEventListener('click', () => {
      this.checkNumberInput(q);
    });

    // Memory cards
    document.querySelectorAll('[data-mem-idx]').forEach(cardEl => {
      cardEl.addEventListener('click', () => this.flipMemoryCard(Number(cardEl.dataset.memIdx), cardEl, q));
    });
  },

  checkNumberInput(q) {
    if (!this.state || this.state.answeredCurrent || !this.state.inputBuffer) return;
    const norm = (s) => String(s).trim().replace('.', ',');
    if (norm(this.state.inputBuffer) === norm(q.answer)) {
      this.handleCorrect();
    } else {
      this.handleWrong();
      this.state.inputBuffer = '';
      this.render();
    }
  },

  handleKeyboard(e) {
    const q = this.current();
    if (!q || q.type !== 'input_num' || this.state.answeredCurrent) return;
    if (e.key >= '0' && e.key <= '9' && this.state.inputBuffer.length < 8) {
      this.state.inputBuffer += e.key;
      const disp = document.getElementById('numpad-val');
      if (disp) disp.textContent = this.state.inputBuffer;
      const chk = document.getElementById('btn-num-check');
      if (chk) chk.disabled = false;
    } else if ((e.key === ',' || e.key === '.') && q.allowComma && !this.state.inputBuffer.includes(',')) {
      this.state.inputBuffer += ',';
      const disp = document.getElementById('numpad-val');
      if (disp) disp.textContent = this.state.inputBuffer;
    } else if (e.key === 'Backspace') {
      this.state.inputBuffer = this.state.inputBuffer.slice(0, -1);
      const disp = document.getElementById('numpad-val');
      if (disp) disp.textContent = this.state.inputBuffer || '—';
      const chk = document.getElementById('btn-num-check');
      if (chk) chk.disabled = !this.state.inputBuffer;
    } else if (e.key === 'Enter') {
      this.checkNumberInput(q);
    }
  },

  flipMemoryCard(idx, cardEl, q) {
    if (this.state.memLocked || this.state.answeredCurrent) return;
    if (cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

    window.Adilou.Audio.playFlip();
    cardEl.classList.add('flipped');
    this.state.memFlipped.push({ idx, el: cardEl, card: this.state.memCards[idx] });

    if (this.state.memFlipped.length === 2) {
      this.state.memLocked = true;
      this.state.memTries += 1;
      const [first, second] = this.state.memFlipped;
      if (first.card.pairId === second.card.pairId) {
        setTimeout(() => {
          first.el.classList.add('matched');
          second.el.classList.add('matched');
          window.Adilou.Audio.playSuccess();
          this.state.memMatched += 1;
          this.state.memFlipped = [];
          this.state.memLocked = false;
          const meta = document.querySelector('.memory-meta');
          if (meta) {
            meta.innerHTML = `<span>Paires trouvées : <strong>${this.state.memMatched} / ${q.pairs.length}</strong></span><span>Essais : <strong>${this.state.memTries}</strong></span>`;
          }
          if (this.state.memMatched === q.pairs.length) {
            this.handleCorrect();
          }
        }, 320);
      } else {
        setTimeout(() => {
          first.el.classList.remove('flipped');
          second.el.classList.remove('flipped');
          this.state.memFlipped = [];
          this.state.memLocked = false;
          window.Adilou.Audio.playError();
        }, 720);
      }
    }
  },

  handleCorrect() {
    if (!this.state.wrongOnCurrent) {
      this.state.firstTryCorrect += 1;
    }
    const q = this.current();
    if (q && q.key) {
      window.Adilou.Storage.markQuestionSeen(this.state.level, this.state.subject, q.key);
    }
    this.state.answeredCurrent = true;
    this.state.showHint = false;
    window.Adilou.Audio.playSuccess();
    const lines = window.Adilou.Config.MASCOT_LINES.correct;
    const msg = lines[Math.floor(Math.random() * lines.length)];
    window.Adilou.Audio.speak(msg);
    this.render();
  },

  handleWrong() {
    this.state.wrongOnCurrent = true;
    this.state.showHint = true;
    window.Adilou.Audio.playError();
    const lines = window.Adilou.Config.MASCOT_LINES.retry;
    const msg = lines[Math.floor(Math.random() * lines.length)];
    window.Adilou.Audio.speak(msg);
    const card = document.querySelector('.exercise-card');
    if (card && !document.querySelector('.feedback-banner.hint')) {
      const q = this.current();
      const banner = document.createElement('div');
      banner.className = 'feedback-banner hint';
      banner.innerHTML = `<span>💡 <strong>Indice d’Adilou :</strong> ${q.hint}</span>`;
      card.appendChild(banner);
    }
  },

  nextQuestion() {
    if (this.state.index >= this.state.questions.length - 1) {
      this.finishSession();
      return;
    }
    this.state.index += 1;
    this.state.wrongOnCurrent = false;
    this.state.answeredCurrent = false;
    this.state.showHint = false;
    this.state.countedSet = new Set();
    this.state.builtParts = [];
    this.state.usedTileIndices = new Set();
    this.state.inputBuffer = '';
    this.state.memCards = [];
    this.state.memFlipped = [];
    this.state.memLocked = false;
    this.state.memMatched = 0;
    this.state.memTries = 0;
    this.render();
  },

  finishSession() {
    const total = this.state.questions.length;
    const ft = this.state.firstTryCorrect;
    const stars = ft >= total - 1 ? 3 : (ft >= Math.ceil(total / 2) ? 2 : 1);
    const coins = 12 + stars * 6;
    const tokens = 1;

    const { newlyUnlocked: newStickers, holidayDayCompleted } = window.Adilou.Storage.recordSession({
      level: this.state.level,
      subject: this.state.subject,
      stars,
      coins,
      tokens,
      firstTryCount: ft
    });

    window.Adilou.App.updateHUD(true);
    window.Adilou.Audio.playFanfare();
    window.Adilou.App.launchConfetti();

    const profile = window.Adilou.Storage.getActiveProfile();
    const avatar = window.Adilou.Config.getAvatar(profile.avatar);
    const subj = window.Adilou.Config.getSubject(this.state.subject);

    let dayBannerHtml = '';
    if (holidayDayCompleted) {
      const dayDef = window.Adilou.Config.HOLIDAY_DAYS.find(d => d.day === holidayDayCompleted);
      dayBannerHtml = `
        <div class="new-sticker-banner" style="background:linear-gradient(135deg,#dbeafe,#bfdbfe);border-color:#3b82f6;">
          <span style="font-size:2.1rem;">${dayDef ? dayDef.emoji : '📅'}</span>
          <div style="text-align:left;">
            <div style="font-size:0.78rem;color:#1d4ed8;text-transform:uppercase;">Jour ${holidayDayCompleted} / 14 validé !</div>
            <div style="font-size:1.05rem;">Cadeau du jour : +20 ☀️ & +1 🎟️</div>
          </div>
        </div>`;
    }

    let stickerHtml = '';
    if (newStickers.length > 0) {
      const st = window.Adilou.Config.STICKERS.find(s => s.id === newStickers[0]);
      if (st) {
        stickerHtml = `
          <div class="new-sticker-banner">
            <span style="font-size:2.2rem;">${st.emoji}</span>
            <div style="text-align:left;">
              <div style="font-size:0.8rem;color:#b45309;text-transform:uppercase;">Nouvel autocollant !</div>
              <div style="font-size:1.1rem;">${st.name}</div>
            </div>
          </div>`;
      }
    }

    window.Adilou.App.openModal(`
      <div style="display:flex;justify-content:center;">
        ${window.Adilou.Mascot.render('celebrating', avatar.hat, 'profiles-mascot')}
      </div>
      <h2 style="margin:6px 0 4px;font-size:2rem;font-weight:900;color:#b45309;">🎁 Coffre aux Trésors !</h2>
      <p style="margin:0;font-size:1.1rem;font-weight:700;color:#475569;">
        Bravo ${profile.name} ! Tu as terminé <strong>${subj.name}</strong> !
      </p>
      <div style="font-size:2.6rem;margin:12px 0;">
        ${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}
      </div>
      <div class="rewards-row">
        <span class="reward-chip r-stars">+${stars} étoile${stars > 1 ? 's' : ''} ⭐</span>
        <span class="reward-chip r-coins">+${coins} soleils ☀️</span>
        <span class="reward-chip r-tokens">+${tokens} jeton 🎟️</span>
      </div>
      ${dayBannerHtml}
      ${stickerHtml}
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:20px;">
        <button type="button" class="btn btn-orange btn-lg" id="modal-replay">🔄 Rejouer</button>
        <button type="button" class="btn btn-green btn-lg" id="modal-village">🏡 Retour au Village</button>
      </div>
    `);

    document.getElementById('modal-replay')?.addEventListener('click', () => {
      window.Adilou.App.closeModal();
      this.start(this.state.subject);
    });
    document.getElementById('modal-village')?.addEventListener('click', () => {
      window.Adilou.App.closeModal();
      window.Adilou.Village.open();
    });
  }
};
