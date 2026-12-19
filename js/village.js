window.Adilou = window.Adilou || {};

window.Adilou.Village = {
  open() {
    window.Adilou.App.showScreen('village');
    this.render();
  },

  render() {
    const container = document.getElementById('screen-village');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!container || !profile) return;

    const level = window.Adilou.Config.getLevel(profile.level);
    const avatar = window.Adilou.Config.getAvatar(profile.avatar);
    const lines = window.Adilou.Config.MASCOT_LINES.welcome;
    const greeting = lines[Math.floor(Math.random() * lines.length)]
      .replace('{name}', profile.name)
      .replace('{levelName}', level.name);

    const gardenCount = profile.garden.length;
    const subjectCards = window.Adilou.Config.SUBJECTS.map(subj => {
      const stat = profile.stats[`${level.id}_${subj.id}`];
      const sessions = stat ? stat.sessions : 0;
      const bestStars = stat ? stat.bestStars : 0;
      return `
        <button type="button" class="village-building b-${subj.id}" data-subject="${subj.id}">
          ${sessions > 0 ? `<span class="building-badge" style="background:${subj.color};">✓ ${sessions}×</span>` : ''}
          <div class="building-art" style="background:${subj.bg};">${subj.icon}</div>
          <h2 class="building-title">${subj.name}</h2>
          <p class="building-sub">${subj.subtitles[level.cycle]}</p>
          <span class="building-cta" style="background:${subj.color};">C’est parti !</span>
          <div class="building-stars">${bestStars > 0 ? '⭐'.repeat(bestStars) + '☆'.repeat(3 - bestStars) : 'Nouveau défi !'}</div>
        </button>`;
    }).join('');

    const doneDays = (profile.holidayDays || []).length;
    const todayCount = window.Adilou.Storage.getTodayCount();
    const curDayNum = doneDays >= 14
      ? 14
      : (todayCount >= 2 ? Math.max(1, doneDays) : doneDays + 1);
    const curDayDef = window.Adilou.Config.HOLIDAY_DAYS[curDayNum - 1];
    const dayStatusText = doneDays >= 14
      ? '🏆 Parcours 14 jours terminé !'
      : (todayCount >= 2 ? `✅ Objectif du jour réussi !` : `Défis du jour : ${todayCount} / 2`);

    container.innerHTML = `
      <div class="village-world">
        <div class="sky-sun" aria-hidden="true"></div>
        <div class="cloud cloud-1" aria-hidden="true"></div>
        <div class="cloud cloud-2" aria-hidden="true"></div>
        <div class="cloud cloud-3" aria-hidden="true"></div>

        <!-- Soft cartoon hills background -->
        <svg class="village-hills" viewBox="0 0 1440 700" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 320 Q280 230 620 310 T1440 280 L1440 700 L0 700 Z" fill="#8ee35e"/>
          <path d="M0 400 Q420 310 860 390 T1440 360 L1440 700 L0 700 Z" fill="#63c73e"/>
          <path d="M520 700 Q620 500 720 430 Q800 380 860 700 Z" fill="#f7e3a8" opacity="0.5"/>
          <circle cx="110" cy="480" r="14" fill="#fde047" opacity="0.7"/>
          <circle cx="1320" cy="440" r="12" fill="#f472b6" opacity="0.7"/>
          <circle cx="1260" cy="590" r="11" fill="#fff" opacity="0.8"/>
          <circle cx="180" cy="610" r="10" fill="#fb923c" opacity="0.7"/>
        </svg>

        <div class="village-header">
          <button type="button" class="village-mascot-btn" id="village-mascot-btn" title="Parler à Adilou">
            ${window.Adilou.Mascot.render('waving', avatar.hat, 'village-mascot-svg')}
          </button>
          <div class="speech-bubble" id="village-speech" title="Clique pour écouter Adilou">
            <div class="speech-bubble-title">Adilou te dit :</div>
            <p class="speech-bubble-text" id="village-speech-text">${greeting}</p>
          </div>
        </div>

        <div class="village-level-banner">
          <div class="level-badge-pill" style="background:${level.color};">
            <span>${level.emoji}</span>
            <span>Niveau : ${level.name} (${level.age})</span>
          </div>
          <button type="button" class="holiday-banner" id="open-calendar-btn" title="Voir le Parcours 14 Jours">
            <span class="hb-emoji">${curDayDef.emoji}</span>
            <span class="hb-text"><strong>Jour ${curDayNum}/14</strong> • ${curDayDef.title}</span>
            <span class="hb-pill">${dayStatusText}</span>
          </button>
        </div>

        <div class="village-grid">
          ${subjectCards}

          <button type="button" class="village-building b-garden" id="open-garden-btn">
            <span class="building-badge" style="background:#f59e0b;">${gardenCount} 🌱</span>
            <div class="building-art" style="background:#fef3c7;">🌻</div>
            <h2 class="building-title">Mon Jardin Magique</h2>
            <p class="building-sub">Plante, arrose et décore avec tes soleils !</p>
            <span class="building-cta" style="background:#f59e0b;">Jardiner</span>
            <div class="building-stars">☀️ ${profile.coins} soleils disponibles</div>
          </button>

          <button type="button" class="village-building b-minigames" id="open-minigames-btn">
            <span class="building-badge" style="background:#ec4899;">${profile.tokens} 🎟️</span>
            <div class="building-art" style="background:#fce7f3;">🎪</div>
            <h2 class="building-title">La Fête Foraine</h2>
            <p class="building-sub">Ballons, Peinture & Xylophone Magique</p>
            <span class="building-cta" style="background:#ec4899;">Jouer !</span>
            <div class="building-stars">🎉 3 activités amusantes</div>
          </button>
        </div>

        <div class="village-footer-tip">
          💡 Astuce : tu peux changer de classe (de la PS au CM2) à tout moment dans la barre en haut !
        </div>
      </div>
    `;

    // Events
    container.querySelectorAll('[data-subject]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        window.Adilou.Exercises.start(btn.dataset.subject);
      });
    });

    document.getElementById('open-garden-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Garden.open();
    });

    document.getElementById('open-minigames-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Minigames.open();
    });

    document.getElementById('open-calendar-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Notebook.open('calendar');
    });

    const speakGreeting = () => {
      window.Adilou.Audio.playPop();
      const tips = [
        greeting,
        `Gagne des soleils ☀️ dans les maisons pour agrandir ton Jardin Magique !`,
        `Chaque aventure terminée te donne un jeton 🎟️ pour La Fête Foraine !`,
        `Regarde ton Carnet de Vacances 🏆 pour voir tes autocollants et ton diplôme !`
      ];
      const next = tips[Math.floor(Math.random() * tips.length)];
      const el = document.getElementById('village-speech-text');
      if (el) el.textContent = next;
      window.Adilou.Audio.speak(next);
    };

    document.getElementById('village-mascot-btn')?.addEventListener('click', speakGreeting);
    document.getElementById('village-speech')?.addEventListener('click', speakGreeting);
  }
};
