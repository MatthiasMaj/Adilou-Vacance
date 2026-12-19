window.Adilou = window.Adilou || {};

window.Adilou.Notebook = {
  tab: 'progress', // 'progress' | 'stickers' | 'diploma'

  open(tab = 'progress') {
    this.tab = tab;
    window.Adilou.App.showScreen('notebook');
    this.render();
  },

  render() {
    const container = document.getElementById('screen-notebook');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!container || !profile) return;

    const level = window.Adilou.Config.getLevel(profile.level);

    let bodyHtml = '';
    if (this.tab === 'progress') {
      const cards = window.Adilou.Config.SUBJECTS.map(subj => {
        const st = profile.stats[`${level.id}_${subj.id}`] || { sessions: 0, bestStars: 0, totalCorrect: 0 };
        const poolSize = window.Adilou.Exercises.getFullPool(level.id, subj.id).length;
        const seenCount = (profile.seenKeys?.[`${level.id}_${subj.id}`] || []).length;
        const pct = poolSize > 0 ? Math.min(100, Math.round((seenCount / poolSize) * 100)) : 0;
        return `
          <div class="progress-subject-card">
            <div class="progress-subject-head">
              <span style="font-size:1.6rem;">${subj.icon}</span>
              <span>${subj.name}</span>
            </div>
            <div style="font-size:0.9rem;color:#64748b;font-weight:700;">${subj.subtitles[level.cycle]}</div>
            <div class="progress-bar-track">
              <div class="progress-bar-fill" style="width:${pct}%;background:${subj.color};"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:800;gap:6px;flex-wrap:wrap;">
              <span>Défis uniques : ${seenCount} / ${poolSize}</span>
              <span>${st.bestStars > 0 ? '⭐'.repeat(st.bestStars) : `${st.sessions} session`}</span>
            </div>
          </div>`;
      }).join('');

      const totalSess = profile.totalSessions || 0;
      const totalUnique = Object.values(profile.seenKeys || {}).reduce((acc, arr) => acc + (Array.isArray(arr) ? arr.length : 0), 0);
      bodyHtml = `
        <h2 style="margin:0 0 6px;font-size:1.5rem;font-weight:900;">📊 Mes progrès en ${level.name}</h2>
        <p style="margin:0 0 12px;font-weight:700;color:#64748b;">
          Total : <strong>${totalSess}</strong> aventure${totalSess > 1 ? 's' : ''} terminée${totalSess > 1 ? 's' : ''} •
          <strong>${totalUnique}</strong> défi${totalUnique > 1 ? 's' : ''} maîtrisé${totalUnique > 1 ? 's' : ''} •
          <strong>${profile.stars}</strong> étoile${profile.stars > 1 ? 's' : ''} ⭐ •
          <strong>${profile.stickers.length} / ${window.Adilou.Config.STICKERS.length}</strong> autocollants
        </p>
        <div class="progress-grid">${cards}</div>
      `;
    } else if (this.tab === 'calendar') {
      const done = profile.holidayDays || [];
      const todayCount = window.Adilou.Storage.getTodayCount();
      const nextDay = todayCount >= 2 ? null : Math.min(14, done.length + 1);
      const dayCards = window.Adilou.Config.HOLIDAY_DAYS.map(d => {
        const isDone = done.includes(d.day);
        const isCurrent = nextDay !== null && !isDone && d.day === nextDay;
        return `
          <div class="cal-day ${isDone ? 'done' : ''} ${isCurrent ? 'current' : ''}">
            <div class="cal-num">Jour ${d.day}</div>
            <div class="cal-emoji">${isDone ? '🏅' : d.emoji}</div>
            <div class="cal-title">${d.title}</div>
            <div class="cal-desc">${isDone ? 'Tampon gagné !' : (isCurrent ? `Aujourd’hui (${todayCount}/2)` : d.desc)}</div>
          </div>`;
      }).join('');
      bodyHtml = `
        <h2 style="margin:0 0 6px;font-size:1.5rem;font-weight:900;">📅 Mon Parcours Vacances (2 Semaines)</h2>
        <p style="margin:0 0 12px;font-weight:700;color:#64748b;">
          Termine <strong>2 aventures par jour</strong> pour tamponner le jour et gagner un <strong>Cadeau du Jour (+20 ☀️ et +1 🎟️)</strong> !<br>
          Progression : <strong>${done.length} / 14 jours</strong> validés.
        </p>
        <div class="calendar-grid">${dayCards}</div>
      `;
    } else if (this.tab === 'stickers') {
      const stickersHtml = window.Adilou.Config.STICKERS.map(st => {
        const unlocked = profile.stickers.includes(st.id);
        return `
          <div class="sticker-card ${unlocked ? '' : 'locked'}">
            <span class="sticker-emoji">${st.emoji}</span>
            <span class="sticker-name">${unlocked ? st.name : '???'}</span>
            <span class="sticker-desc">${st.desc}</span>
          </div>`;
      }).join('');

      bodyHtml = `
        <h2 style="margin:0 0 6px;font-size:1.5rem;font-weight:900;">🌈 Mon Album d’Autocollants</h2>
        <p style="margin:0 0 8px;font-weight:700;color:#64748b;">
          Débloqués : <strong>${profile.stickers.length} / ${window.Adilou.Config.STICKERS.length}</strong>
        </p>
        <div class="stickers-grid">${stickersHtml}</div>
      `;
    } else {
      const dateStr = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
      bodyHtml = `
        <div class="diploma-frame">
          <div style="font-size:2.4rem;">🏆 🌟 🏆</div>
          <div style="font-weight:800;letter-spacing:1.4px;color:#b45309;font-size:0.9rem;text-transform:uppercase;">Village d’Adilou • Cahier de Vacances</div>
          <h2 class="diploma-title">Diplôme de Champion des Vacances</h2>
          <p style="font-size:1.1rem;font-weight:700;color:#475569;margin:8px 0;">Décerné avec fierté à :</p>
          <div class="diploma-name">${profile.name}</div>
          <p style="font-size:1.08rem;font-weight:700;color:#334155;line-height:1.5;">
            Pour ses superbes progrès au niveau <strong>${level.name}</strong>,<br>
            avec <strong>${profile.stars} étoile${profile.stars > 1 ? 's' : ''}</strong> et
            <strong>${profile.totalSessions || 0} aventure${(profile.totalSessions || 0) > 1 ? 's' : ''}</strong> réussie${(profile.totalSessions || 0) > 1 ? 's' : ''} !
          </p>
          <div class="diploma-seal">🦊</div>
          <p style="margin:10px 0 0;font-size:0.92rem;font-weight:700;color:#92400e;">Signé Adilou • ${dateStr}</p>
        </div>
        <div style="text-align:center;margin-top:16px;">
          <button type="button" class="btn btn-orange btn-lg" id="btn-download-diploma">💾 Télécharger mon diplôme (PNG)</button>
        </div>
      `;
    }

    container.innerHTML = `
      <div class="notebook-world">
        <div class="notebook-wrap">
          <div class="notebook-header">
            <button type="button" class="btn btn-cream" id="nb-back-village">⬅️ Retour au Village</button>
            <div class="page-title-card">
              <span style="font-size:1.7rem;">🏆</span>
              <h1>Mon Carnet de Vacances</h1>
            </div>
            <div style="width:120px;"></div>
          </div>

          <div class="notebook-tabs">
            <button type="button" class="btn ${this.tab === 'progress' ? 'btn-purple' : 'btn-cream'}" data-nb-tab="progress">📊 Mes progrès</button>
            <button type="button" class="btn ${this.tab === 'calendar' ? 'btn-green' : 'btn-cream'}" data-nb-tab="calendar">📅 14 Jours (${(profile.holidayDays || []).length})</button>
            <button type="button" class="btn ${this.tab === 'stickers' ? 'btn-pink' : 'btn-cream'}" data-nb-tab="stickers">🌈 Autocollants (${profile.stickers.length})</button>
            <button type="button" class="btn ${this.tab === 'diploma' ? 'btn-orange' : 'btn-cream'}" data-nb-tab="diploma">🎓 Mon diplôme</button>
          </div>

          <div class="notebook-panel">${bodyHtml}</div>
        </div>
      </div>
    `;

    document.getElementById('nb-back-village')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Village.open();
    });

    container.querySelectorAll('[data-nb-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        this.tab = btn.dataset.nbTab;
        this.render();
      });
    });

    document.getElementById('btn-download-diploma')?.addEventListener('click', () => {
      this.downloadDiploma(profile, level);
    });
  },

  downloadDiploma(profile, level) {
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 680;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 1000, 680);
    grad.addColorStop(0, '#fffdf5');
    grad.addColorStop(1, '#fef08a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1000, 680);

    ctx.strokeStyle = '#d97706';
    ctx.lineWidth = 18;
    ctx.strokeRect(24, 24, 952, 632);
    ctx.lineWidth = 4;
    ctx.strokeRect(48, 48, 904, 584);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#b45309';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('LE VILLAGE D’ADILOU • CAHIER DE VACANCES', 500, 128);

    ctx.fillStyle = '#92400e';
    ctx.font = 'bold 48px sans-serif';
    ctx.fillText('Diplôme de Champion des Vacances', 500, 200);

    ctx.fillStyle = '#475569';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('Décerné avec fierté à :', 500, 270);

    ctx.fillStyle = '#1d4ed8';
    ctx.font = 'bold 64px sans-serif';
    ctx.fillText(profile.name, 500, 355);

    ctx.fillStyle = '#334155';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`Niveau : ${level.name} (${level.age})`, 500, 425);
    const totalSess = profile.totalSessions || 0;
    ctx.fillText(`⭐ ${profile.stars} étoile${profile.stars > 1 ? 's' : ''} gagnée${profile.stars > 1 ? 's' : ''}   •   ${totalSess} aventure${totalSess > 1 ? 's' : ''} réussie${totalSess > 1 ? 's' : ''}`, 500, 470);

    const dateStr = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
    ctx.fillStyle = '#92400e';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`Signé Adilou — ${dateStr}`, 500, 565);

    const link = document.createElement('a');
    link.download = `diplome-adilou-${profile.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    window.Adilou.Audio.playSuccess();
    window.Adilou.App.toast('🎓 Diplôme téléchargé !');
  }
};
