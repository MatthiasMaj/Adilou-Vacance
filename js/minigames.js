window.Adilou = window.Adilou || {};

window.Adilou.Minigames = {
  mode: 'hub', // 'hub' | 'balloons' | 'paint' | 'xylophone'
  rafId: null,
  balloonTimer: null,
  balloonState: null,
  resizeHandler: null,
  paintState: { color: '#ef4444', size: 10, tool: 'brush', stamp: '⭐', drawing: false, activePointerId: null },
  xyloGuide: null,

  SONGS: [
    {
      name: 'Au clair de la lune',
      notes: [0, 0, 0, 1, 2, 1, 0, 2, 1, 1, 0]
    },
    {
      name: 'Frère Jacques',
      notes: [0, 1, 2, 0, 0, 1, 2, 0, 2, 3, 4, 2, 3, 4]
    },
    {
      name: 'Une souris verte',
      notes: [2, 2, 2, 3, 4, 4, 2, 1, 0, 1, 2]
    }
  ],

  XYLO_BARS: [
    { label: 'Do', freq: 261.63, color: '#ef4444', key: 'A', height: 220 },
    { label: 'Ré', freq: 293.66, color: '#f97316', key: 'S', height: 204 },
    { label: 'Mi', freq: 329.63, color: '#eab308', key: 'D', height: 188 },
    { label: 'Fa', freq: 349.23, color: '#22c55e', key: 'F', height: 172 },
    { label: 'Sol', freq: 392.00, color: '#14b8a6', key: 'G', height: 156 },
    { label: 'La', freq: 440.00, color: '#3b82f6', key: 'H', height: 140 },
    { label: 'Si', freq: 493.88, color: '#8b5cf6', key: 'J', height: 124 },
    { label: 'Do\'', freq: 523.25, color: '#ec4899', key: 'K', height: 110 }
  ],

  stopLoops() {
    if (this.balloonState) {
      this.balloonState.running = false;
    }
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
    if (this.balloonTimer) {
      clearInterval(this.balloonTimer);
      this.balloonTimer = null;
    }
    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler);
      this.resizeHandler = null;
    }
  },

  open() {
    this.stopLoops();
    this.mode = 'hub';
    window.Adilou.App.showScreen('minigames');
    this.renderHub();
  },

  renderHub() {
    this.stopLoops();
    this.mode = 'hub';
    const container = document.getElementById('screen-minigames');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!container || !profile) return;

    const best = profile.highScores?.balloons || 0;

    container.innerHTML = `
      <div class="minigames-world">
        <div class="minigames-header">
          <button type="button" class="btn btn-cream" id="mg-back-village">⬅️ Retour au Village</button>
          <div class="page-title-card">
            <span style="font-size:1.7rem;">🎪</span>
            <h1>La Fête Foraine</h1>
          </div>
          <div class="hud-stat stat-tokens" style="font-size:1.1rem;">🎟️ ${profile.tokens} jeton${profile.tokens > 1 ? 's' : ''}</div>
        </div>

        <div class="minigames-hub-grid">
          <div class="arcade-card">
            <div class="arcade-icon" style="background:#fce7f3;">🎈</div>
            <h2>Attrape-Étoiles & Ballons</h2>
            <p>Éclate les ballons et attrape les étoiles d’or avant la fin du chrono ! Évite les nuages gris.</p>
            <span class="arcade-cost-pill" style="background:#fce7f3;color:#be185d;">🎟️ 1 jeton • Record : ${best} pts</span>
            <button type="button" class="btn btn-pink btn-lg" id="play-balloons-btn">Jouer !</button>
          </div>

          <div class="arcade-card">
            <div class="arcade-icon" style="background:#dbeafe;">🎨</div>
            <h2>L’Atelier de Peinture</h2>
            <p>Dessine librement, ajoute des tampons rigolos et télécharge ton chef-d’œuvre !</p>
            <span class="arcade-cost-pill" style="background:#dcfce7;color:#15803d;">✨ Accès libre</span>
            <button type="button" class="btn btn-green btn-lg" id="play-paint-btn">Dessiner</button>
          </div>

          <div class="arcade-card">
            <div class="arcade-icon" style="background:#fef3c7;">🎵</div>
            <h2>Xylophone Magique</h2>
            <p>Joue tes propres mélodies ou suis les touches qui s’illuminent pour apprendre 3 chansons !</p>
            <span class="arcade-cost-pill" style="background:#dcfce7;color:#15803d;">✨ Accès libre</span>
            <button type="button" class="btn btn-orange btn-lg" id="play-xylo-btn">Jouer de la musique</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('mg-back-village')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Village.open();
    });

    document.getElementById('play-balloons-btn')?.addEventListener('click', () => {
      const p = window.Adilou.Storage.getActiveProfile();
      if (p.tokens <= 0) {
        window.Adilou.Audio.playError();
        window.Adilou.App.toast('Termine une aventure éducative pour gagner un jeton 🎟️ !');
        return;
      }
      window.Adilou.Storage.updateActive(prof => { prof.tokens -= 1; });
      window.Adilou.App.updateHUD(true);
      this.startBalloons();
    });

    document.getElementById('play-paint-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Storage.unlockSticker('artiste_en_herbe');
      this.startPaint();
    });

    document.getElementById('play-xylo-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.startXylophone();
    });
  },

  // --------------------------------------------------------------------------
  // 1. ATTRAPE-ÉTOILES & BALLONS
  // --------------------------------------------------------------------------
  startBalloons() {
    this.stopLoops();
    this.mode = 'balloons';
    const container = document.getElementById('screen-minigames');
    container.innerHTML = `
      <div class="minigames-world">
        <div class="game-stage-card">
          <div class="game-stage-bar">
            <button type="button" class="btn btn-cream btn-sm" id="mg-to-hub">⬅️ Fête Foraine</button>
            <div class="game-stat-pill">⭐ Score : <span id="bl-score">0</span></div>
            <div class="game-stat-pill">⏱️ Temps : <span id="bl-time">35</span>s</div>
          </div>
          <canvas id="balloon-canvas"></canvas>
        </div>
      </div>
    `;

    document.getElementById('mg-to-hub')?.addEventListener('click', () => this.renderHub());

    const canvas = document.getElementById('balloon-canvas');
    const sizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(300, Math.floor(rect.width));
      canvas.height = Math.max(320, Math.floor(rect.height || 430));
    };
    sizeCanvas();
    this.resizeHandler = () => sizeCanvas();
    window.addEventListener('resize', this.resizeHandler);
    const ctx = canvas.getContext('2d');

    const st = {
      score: 0,
      timeLeft: 35,
      items: [],
      particles: [],
      spawnTick: 0,
      running: true
    };
    this.balloonState = st;

    const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#ec4899', '#8b5cf6'];

    const spawnItem = () => {
      const r = Math.random();
      const x = 44 + Math.random() * (canvas.width - 88);
      if (r < 0.14) {
        st.items.push({ kind: 'cloud', x, y: canvas.height + 36, r: 28, vy: 1.8 + Math.random() * 1.4, label: '⛈️' });
      } else if (r < 0.34) {
        st.items.push({ kind: 'star', x, y: canvas.height + 36, r: 26, vy: 2.4 + Math.random() * 1.6, label: '🌟' });
      } else {
        st.items.push({
          kind: 'balloon',
          x,
          y: canvas.height + 40,
          r: 28,
          vy: 1.9 + Math.random() * 1.8,
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    const burst = (x, y, color) => {
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 2 + Math.random() * 4;
        st.particles.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, life: 24, color });
      }
    };

    const hitTest = (clientX, clientY) => {
      if (!st.running) return;
      const b = canvas.getBoundingClientRect();
      const px = (clientX - b.left) * (canvas.width / b.width);
      const py = (clientY - b.top) * (canvas.height / b.height);

      for (let i = st.items.length - 1; i >= 0; i--) {
        const it = st.items[i];
        const dist = Math.hypot(px - it.x, py - it.y);
        if (dist <= it.r + 22) {
          st.items.splice(i, 1);
          if (it.kind === 'cloud') {
            st.timeLeft = Math.max(0, st.timeLeft - 2);
            window.Adilou.Audio.playError();
            burst(it.x, it.y, '#64748b');
          } else if (it.kind === 'star') {
            st.score += 30;
            window.Adilou.Audio.playSuccess();
            burst(it.x, it.y, '#facc15');
          } else {
            st.score += 10;
            window.Adilou.Audio.playPop();
            burst(it.x, it.y, it.color);
          }
          const scoreEl = document.getElementById('bl-score');
          const timeEl = document.getElementById('bl-time');
          if (scoreEl) scoreEl.textContent = st.score;
          if (timeEl) timeEl.textContent = st.timeLeft;
          break;
        }
      }
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      hitTest(e.clientX, e.clientY);
    }, { passive: false });

    this.balloonTimer = setInterval(() => {
      if (!st.running) return;
      st.timeLeft -= 1;
      const timeEl = document.getElementById('bl-time');
      if (timeEl) timeEl.textContent = Math.max(0, st.timeLeft);
      if (st.timeLeft <= 0) {
        st.running = false;
        this.stopLoops();
        this.finishBalloons(st.score);
      }
    }, 1000);

    const loop = () => {
      if (!st.running || this.mode !== 'balloons') return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Soft decorative clouds
      ctx.fillStyle = 'rgba(255,255,255,0.45)';
      ctx.beginPath(); ctx.arc(120, 90, 38, 0, Math.PI * 2); ctx.arc(155, 86, 46, 0, Math.PI * 2); ctx.arc(195, 92, 34, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(canvas.width - 140, 120, 32, 0, Math.PI * 2); ctx.arc(canvas.width - 105, 115, 42, 0, Math.PI * 2); ctx.fill();

      st.spawnTick += 1;
      if (st.spawnTick % 34 === 0) spawnItem();

      for (let i = st.items.length - 1; i >= 0; i--) {
        const it = st.items[i];
        it.y -= it.vy;
        it.x += Math.sin(it.y / 32) * 0.6;
        if (it.y < -50) {
          st.items.splice(i, 1);
          continue;
        }
        if (it.kind === 'balloon') {
          // String
          ctx.strokeStyle = 'rgba(255,255,255,0.85)';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(it.x, it.y + it.r); ctx.lineTo(it.x, it.y + it.r + 22); ctx.stroke();
          // Balloon
          ctx.fillStyle = it.color;
          ctx.beginPath(); ctx.ellipse(it.x, it.y, it.r * 0.88, it.r, 0, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke();
          // Shine
          ctx.fillStyle = 'rgba(255,255,255,0.5)';
          ctx.beginPath(); ctx.ellipse(it.x - 8, it.y - 9, 5, 9, -0.4, 0, Math.PI * 2); ctx.fill();
        } else {
          ctx.font = '44px serif';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(it.label, it.x, it.y);
        }
      }

      for (let i = st.particles.length - 1; i >= 0; i--) {
        const p = st.particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 1;
        if (p.life <= 0) {
          st.particles.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = p.life / 24;
        ctx.fillStyle = p.color;
        ctx.beginPath(); ctx.arc(p.x, p.y, 6, 0, Math.PI * 2); ctx.fill();
        ctx.globalAlpha = 1;
      }

      this.rafId = requestAnimationFrame(loop);
    };

    spawnItem();
    spawnItem();
    loop();
  },

  finishBalloons(score) {
    const bonusCoins = Math.max(4, Math.floor(score / 18));
    let isRecord = false;
    window.Adilou.Storage.updateActive(p => {
      p.coins += bonusCoins;
      if (!p.highScores) p.highScores = { balloons: 0 };
      if (score > p.highScores.balloons) {
        p.highScores.balloons = score;
        isRecord = true;
      }
    });
    if (score >= 100) window.Adilou.Storage.unlockSticker('pop_ballons');
    if (score >= 250) window.Adilou.Storage.unlockSticker('super_ballons');

    window.Adilou.App.updateHUD(true);
    window.Adilou.Audio.playFanfare();
    window.Adilou.App.launchConfetti();

    window.Adilou.App.openModal(`
      <div style="font-size:3.5rem;">🎈🎉</div>
      <h2 style="margin:6px 0;font-size:2rem;font-weight:900;">Partie terminée !</h2>
      <p style="font-size:1.3rem;font-weight:800;color:#1d4ed8;">Score : ${score} points ${isRecord ? '🏆 Nouveau record !' : ''}</p>
      <div class="rewards-row">
        <span class="reward-chip r-coins">+${bonusCoins} soleils ☀️</span>
      </div>
      <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:16px;">
        <button type="button" class="btn btn-pink" id="bl-close-hub">🎪 Retour Fête Foraine</button>
      </div>
    `);

    document.getElementById('bl-close-hub')?.addEventListener('click', () => {
      window.Adilou.App.closeModal();
      this.renderHub();
    });
  },

  // --------------------------------------------------------------------------
  // 2. ATELIER DE PEINTURE
  // --------------------------------------------------------------------------
  startPaint() {
    this.stopLoops();
    this.mode = 'paint';
    const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#14b8a6', '#3b82f6', '#8b5cf6', '#ec4899', '#78350f', '#1e293b'];
    const stamps = ['⭐', '🌸', '🦋', '🌈', '☀️', '🚀', '🦖', '❤️'];

    const container = document.getElementById('screen-minigames');
    container.innerHTML = `
      <div class="minigames-world">
        <div class="game-stage-card">
          <div class="game-stage-bar">
            <button type="button" class="btn btn-cream btn-sm" id="paint-back">⬅️ Fête Foraine</button>
            <strong style="font-size:1.2rem;">🎨 L’Atelier de Peinture</strong>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="button" class="btn btn-cream btn-sm" id="paint-clear">🗑️ Effacer</button>
              <button type="button" class="btn btn-green btn-sm" id="paint-save">💾 Enregistrer</button>
            </div>
          </div>

          <div class="paint-toolbar">
            <div class="paint-colors">
              ${colors.map(c => `<button type="button" class="color-dot ${this.paintState.color === c && this.paintState.tool === 'brush' ? 'active' : ''}" data-pcolor="${c}" style="background:${c};" aria-label="Couleur"></button>`).join('')}
            </div>
            <button type="button" class="btn btn-sm ${this.paintState.tool === 'eraser' ? 'btn-orange' : 'btn-cream'}" id="paint-eraser">🧽 Gomme</button>
            <div style="display:flex;gap:4px;">
              <button type="button" class="btn btn-sm ${this.paintState.size === 5 ? 'btn-purple' : 'btn-cream'}" data-psize="5">•</button>
              <button type="button" class="btn btn-sm ${this.paintState.size === 10 ? 'btn-purple' : 'btn-cream'}" data-psize="10">●</button>
              <button type="button" class="btn btn-sm ${this.paintState.size === 20 ? 'btn-purple' : 'btn-cream'}" data-psize="20">⬤</button>
            </div>
            <div style="display:flex;gap:4px;flex-wrap:wrap;">
              ${stamps.map(s => `<button type="button" class="stamp-btn ${this.paintState.tool === 'stamp' && this.paintState.stamp === s ? 'active' : ''}" data-pstamp="${s}">${s}</button>`).join('')}
            </div>
          </div>

          <canvas id="paint-canvas"></canvas>
        </div>
      </div>
    `;

    const canvas = document.getElementById('paint-canvas');
    const ctx = canvas.getContext('2d');
    const sizePaintCanvas = (preserve) => {
      let snapshot = null;
      if (preserve && canvas.width > 0 && canvas.height > 0) {
        snapshot = document.createElement('canvas');
        snapshot.width = canvas.width;
        snapshot.height = canvas.height;
        snapshot.getContext('2d').drawImage(canvas, 0, 0);
      }
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(300, Math.floor(rect.width));
      canvas.height = Math.max(320, Math.floor(rect.height || 420));
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      if (snapshot) {
        ctx.drawImage(snapshot, 0, 0, canvas.width, canvas.height);
      }
    };
    sizePaintCanvas(false);
    this.resizeHandler = () => sizePaintCanvas(true);
    window.addEventListener('resize', this.resizeHandler);

    const getPos = (e) => {
      const r = canvas.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) * (canvas.width / r.width),
        y: (e.clientY - r.top) * (canvas.height / r.height)
      };
    };

    canvas.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (this.paintState.activePointerId !== null && this.paintState.activePointerId !== e.pointerId) {
        return; // ignore resting palm / second finger
      }
      const pos = getPos(e);
      if (this.paintState.tool === 'stamp') {
        ctx.font = '48px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.paintState.stamp, pos.x, pos.y);
        window.Adilou.Audio.playPop();
        return;
      }
      this.paintState.drawing = true;
      this.paintState.activePointerId = e.pointerId;
      try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
      ctx.beginPath();
      ctx.moveTo(pos.x, pos.y);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = this.paintState.size;
      ctx.strokeStyle = this.paintState.tool === 'eraser' ? '#ffffff' : this.paintState.color;
      ctx.lineTo(pos.x + 0.1, pos.y + 0.1);
      ctx.stroke();
    }, { passive: false });

    canvas.addEventListener('pointermove', (e) => {
      if (!this.paintState.drawing || e.pointerId !== this.paintState.activePointerId) return;
      e.preventDefault();
      const pos = getPos(e);
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    }, { passive: false });

    const stopDraw = (e) => {
      if (e && this.paintState.activePointerId !== null && e.pointerId !== this.paintState.activePointerId) return;
      this.paintState.drawing = false;
      this.paintState.activePointerId = null;
    };
    canvas.addEventListener('pointerup', stopDraw);
    canvas.addEventListener('pointercancel', stopDraw);
    canvas.addEventListener('pointerleave', stopDraw);

    const refreshActive = () => {
      container.querySelectorAll('[data-pcolor]').forEach(b => {
        b.classList.toggle('active', this.paintState.tool === 'brush' && b.dataset.pcolor === this.paintState.color);
      });
      container.querySelectorAll('[data-pstamp]').forEach(b => {
        b.classList.toggle('active', this.paintState.tool === 'stamp' && b.dataset.pstamp === this.paintState.stamp);
      });
      container.querySelectorAll('[data-psize]').forEach(b => {
        const s = Number(b.dataset.psize);
        b.className = `btn btn-sm ${this.paintState.size === s ? 'btn-purple' : 'btn-cream'}`;
      });
      const er = document.getElementById('paint-eraser');
      if (er) er.className = `btn btn-sm ${this.paintState.tool === 'eraser' ? 'btn-orange' : 'btn-cream'}`;
    };

    container.querySelectorAll('[data-pcolor]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.paintState.tool = 'brush';
        this.paintState.color = btn.dataset.pcolor;
        refreshActive();
      });
    });
    container.querySelectorAll('[data-pstamp]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.paintState.tool = 'stamp';
        this.paintState.stamp = btn.dataset.pstamp;
        refreshActive();
      });
    });
    container.querySelectorAll('[data-psize]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.paintState.size = Number(btn.dataset.psize);
        refreshActive();
      });
    });

    document.getElementById('paint-eraser')?.addEventListener('click', () => {
      this.paintState.tool = 'eraser';
      refreshActive();
    });
    document.getElementById('paint-clear')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    });
    document.getElementById('paint-save')?.addEventListener('click', () => {
      window.Adilou.Audio.playSuccess();
      const link = document.createElement('a');
      link.download = 'mon-dessin-adilou.png';
      link.href = canvas.toDataURL('image/png');
      link.click();
      window.Adilou.App.toast('💾 Dessin enregistré !');
    });
    document.getElementById('paint-back')?.addEventListener('click', () => this.renderHub());
  },

  // --------------------------------------------------------------------------
  // 3. XYLOPHONE MAGIQUE
  // --------------------------------------------------------------------------
  startXylophone() {
    this.stopLoops();
    this.mode = 'xylophone';
    this.xyloGuide = null;
    const container = document.getElementById('screen-minigames');
    container.innerHTML = `
      <div class="minigames-world">
        <div class="game-stage-card">
          <div class="game-stage-bar">
            <button type="button" class="btn btn-cream btn-sm" id="xylo-back">⬅️ Fête Foraine</button>
            <strong style="font-size:1.25rem;">🎵 Le Xylophone Magique</strong>
            <span class="game-stat-pill keyboard-only">Touches clavier : A à K</span>
          </div>

          <div class="xylo-songs">
            ${this.SONGS.map((s, idx) => `<button type="button" class="btn btn-purple btn-sm" data-song-idx="${idx}">🎼 ${s.name}</button>`).join('')}
            <button type="button" class="btn btn-cream btn-sm" id="xylo-free-btn">🎹 Mode libre</button>
          </div>

          <div class="xylo-guide" id="xylo-guide">Touche les lames colorées pour faire de la musique !</div>

          <div class="xylo-board">
            ${this.XYLO_BARS.map((bar, idx) => `
              <button type="button" class="xylo-bar" data-xylo-idx="${idx}" style="background:${bar.color};height:${bar.height}px;">
                <span>${bar.label}</span>
                <span class="xylo-key-hint">${bar.key}</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    document.getElementById('xylo-back')?.addEventListener('click', () => this.renderHub());
    document.getElementById('xylo-free-btn')?.addEventListener('click', () => {
      this.xyloGuide = null;
      this.updateXyloGuideUI();
    });

    container.querySelectorAll('[data-song-idx]').forEach(btn => {
      btn.addEventListener('click', () => {
        const song = this.SONGS[Number(btn.dataset.songIdx)];
        this.xyloGuide = { song, step: 0 };
        this.updateXyloGuideUI();
      });
    });

    container.querySelectorAll('[data-xylo-idx]').forEach(btn => {
      btn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        this.playXyloBar(Number(btn.dataset.xyloIdx));
      }, { passive: false });
    });
  },

  playXyloBar(idx) {
    const bar = this.XYLO_BARS[idx];
    if (!bar) return;
    window.Adilou.Storage.unlockSticker('musicien');
    window.Adilou.Audio.playNote(bar.freq, 0.55);

    const el = document.querySelector(`[data-xylo-idx="${idx}"]`);
    if (el) {
      el.classList.add('playing');
      setTimeout(() => el.classList.remove('playing'), 160);
    }

    if (this.xyloGuide) {
      const target = this.xyloGuide.song.notes[this.xyloGuide.step];
      if (idx === target) {
        this.xyloGuide.step += 1;
        if (this.xyloGuide.step >= this.xyloGuide.song.notes.length) {
          window.Adilou.App.launchConfetti();
          window.Adilou.App.toast(`🎶 Bravo ! Tu as joué « ${this.xyloGuide.song.name} » !`);
          this.xyloGuide = null;
        }
        this.updateXyloGuideUI();
      }
    }
  },

  updateXyloGuideUI() {
    document.querySelectorAll('[data-xylo-idx]').forEach(el => el.classList.remove('guide-next'));
    const guideEl = document.getElementById('xylo-guide');
    if (!this.xyloGuide) {
      if (guideEl) guideEl.textContent = 'Mode libre : touche les lames colorées pour créer ta musique !';
      return;
    }
    const target = this.xyloGuide.song.notes[this.xyloGuide.step];
    const bar = this.XYLO_BARS[target];
    if (guideEl) {
      guideEl.textContent = `🎼 ${this.xyloGuide.song.name} (${this.xyloGuide.step + 1}/${this.xyloGuide.song.notes.length}) — Tape : ${bar.label} (${bar.key})`;
    }
    const targetBtn = document.querySelector(`[data-xylo-idx="${target}"]`);
    if (targetBtn) targetBtn.classList.add('guide-next');
  },

  handleKeyboard(e) {
    if (this.mode !== 'xylophone') return;
    const key = e.key.toUpperCase();
    const idx = this.XYLO_BARS.findIndex(b => b.key === key);
    if (idx !== -1) this.playXyloBar(idx);
  }
};
