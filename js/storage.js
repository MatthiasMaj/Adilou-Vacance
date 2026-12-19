window.Adilou = window.Adilou || {};

window.Adilou.Storage = {
  KEY: 'adilou_vacances_v1',
  data: null,

  todayISO() {
    const d = new Date();
    const mm = String(d.getMonth() + 1).padStart(2, '0');
    const dd = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mm}-${dd}`;
  },

  ensureMigrations(p) {
    if (!p.seenKeys || typeof p.seenKeys !== 'object') p.seenKeys = {};
    if (!Array.isArray(p.holidayDays)) p.holidayDays = [];
    if (!p.todayProgress || typeof p.todayProgress !== 'object') {
      p.todayProgress = { date: this.todayISO(), count: 0 };
    }
    if (!p.stats || typeof p.stats !== 'object') p.stats = {};
    if (!Array.isArray(p.stickers)) p.stickers = [];
    if (!Array.isArray(p.garden)) p.garden = [];
    return p;
  },

  load() {
    try {
      const raw = localStorage.getItem(this.KEY);
      if (raw) {
        this.data = JSON.parse(raw);
      }
    } catch (_) {
      this.data = null;
    }
    if (!this.data || !Array.isArray(this.data.profiles)) {
      this.data = { activeProfileId: null, profiles: [] };
    }
    this.data.profiles.forEach(p => this.ensureMigrations(p));
    return this.data;
  },

  save() {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(this.data));
    } catch (_) {
      // ignore quota errors
    }
  },

  getProfiles() {
    if (!this.data) this.load();
    return this.data.profiles;
  },

  getActiveProfile() {
    if (!this.data) this.load();
    if (!this.data.activeProfileId) return null;
    return this.data.profiles.find(p => p.id === this.data.activeProfileId) || null;
  },

  createProfile({ name, level, avatar }) {
    if (!this.data) this.load();
    const profile = {
      id: 'p_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
      name: (name || 'Explorateur').trim().slice(0, 18),
      level: level || 'CP',
      avatar: avatar || 'explorateur',
      stars: 0,
      coins: 25,
      tokens: 3,
      garden: [], // { slotType: 'plot'|'decor', slotIndex: number, itemId: string, stage: 0..2 }
      stickers: [],
      stats: {}, // key: `${level}_${subject}` -> { sessions, bestStars, totalCorrect }
      seenKeys: {}, // anti-repetition per `${level}_${subject}`
      holidayDays: [], // completed day numbers 1..14
      todayProgress: { date: this.todayISO(), count: 0 },
      totalSessions: 0,
      highScores: { balloons: 0 },
      createdAt: Date.now(),
      lastPlayed: Date.now()
    };
    this.data.profiles.push(profile);
    this.data.activeProfileId = profile.id;
    this.save();
    return profile;
  },

  selectProfile(id) {
    if (!this.data) this.load();
    const p = this.data.profiles.find(item => item.id === id);
    if (!p) return null;
    this.data.activeProfileId = id;
    p.lastPlayed = Date.now();
    this.save();
    return p;
  },

  deleteProfile(id) {
    if (!this.data) this.load();
    this.data.profiles = this.data.profiles.filter(p => p.id !== id);
    if (this.data.activeProfileId === id) {
      this.data.activeProfileId = this.data.profiles[0]?.id || null;
    }
    this.save();
  },

  updateActive(updater) {
    const p = this.getActiveProfile();
    if (!p) return null;
    updater(p);
    p.lastPlayed = Date.now();
    this.save();
    return p;
  },

  setLevel(levelId) {
    return this.updateActive(p => {
      p.level = levelId;
    });
  },

  getSeenKeys(level, subject) {
    const p = this.getActiveProfile();
    if (!p) return [];
    this.ensureMigrations(p);
    return p.seenKeys[`${level}_${subject}`] || [];
  },

  markQuestionSeen(level, subject, key) {
    if (!key) return;
    this.updateActive(p => {
      this.ensureMigrations(p);
      const bucket = `${level}_${subject}`;
      if (!Array.isArray(p.seenKeys[bucket])) p.seenKeys[bucket] = [];
      if (!p.seenKeys[bucket].includes(key)) {
        p.seenKeys[bucket].push(key);
      }
    });
  },

  resetSeenKeys(level, subject) {
    this.updateActive(p => {
      this.ensureMigrations(p);
      p.seenKeys[`${level}_${subject}`] = [];
    });
  },

  getTodayCount() {
    const p = this.getActiveProfile();
    if (!p) return 0;
    this.ensureMigrations(p);
    return p.todayProgress.date === this.todayISO() ? p.todayProgress.count : 0;
  },

  unlockSticker(stickerId) {
    const p = this.getActiveProfile();
    if (!p) return false;
    if (p.stickers.includes(stickerId)) return false;
    p.stickers.push(stickerId);
    if (p.stickers.length >= 15 && !p.stickers.includes('collectionneur')) {
      p.stickers.push('collectionneur');
    }
    this.save();
    return true;
  },

  recordSession({ level, subject, stars, coins, tokens, firstTryCount }) {
    const newlyUnlocked = [];
    let holidayDayCompleted = null;

    this.updateActive(p => {
      this.ensureMigrations(p);
      p.stars += stars;
      p.coins += coins;
      p.tokens += tokens;
      p.totalSessions = (p.totalSessions || 0) + 1;

      const key = `${level}_${subject}`;
      if (!p.stats[key]) {
        p.stats[key] = { sessions: 0, bestStars: 0, totalCorrect: 0 };
      }
      p.stats[key].sessions += 1;
      p.stats[key].bestStars = Math.max(p.stats[key].bestStars, stars);
      p.stats[key].totalCorrect += firstTryCount;

      // 14-day Holiday Journey tracking (2 sessions = 1 stamped day)
      const today = this.todayISO();
      if (p.todayProgress.date !== today) {
        p.todayProgress = { date: today, count: 0 };
      }
      p.todayProgress.count += 1;
      if (p.todayProgress.count === 2 && p.holidayDays.length < 14) {
        const nextDay = p.holidayDays.length + 1;
        if (!p.holidayDays.includes(nextDay)) {
          p.holidayDays.push(nextDay);
          holidayDayCompleted = nextDay;
          p.coins += 20; // Cadeau du jour
          p.tokens += 1;
        }
      }

      const tryUnlock = id => {
        if (!p.stickers.includes(id)) {
          p.stickers.push(id);
          newlyUnlocked.push(id);
        }
      };

      tryUnlock('premier_pas');
      if (subject === 'francais') tryUnlock('amateur_mots');
      if (subject === 'maths') tryUnlock('as_nombres');
      if (subject === 'decouverte') tryUnlock('curieux_nature');
      if (subject === 'logique') tryUnlock('genie_malice');
      if (stars === 3) tryUnlock('score_parfait');
      if (p.totalSessions >= 3) tryUnlock('trois_aventures');
      if (p.totalSessions >= 5) tryUnlock('cinq_aventures');
      if (p.totalSessions >= 10) tryUnlock('dix_aventures');
      if (p.totalSessions >= 20) tryUnlock('vingt_aventures');
      if (p.stars >= 10) tryUnlock('collection_etoiles_10');
      if (p.stars >= 25) tryUnlock('collection_etoiles_25');
      if (p.stars >= 50) tryUnlock('etoiles_50');
      if (p.stars >= 100) tryUnlock('etoiles_100');
      if (p.coins >= 100) tryUnlock('collection_soleils_100');
      if (p.holidayDays.length >= 3) tryUnlock('vacances_3j');
      if (p.holidayDays.length >= 7) tryUnlock('vacances_7j');
      if (p.holidayDays.length >= 14) tryUnlock('vacances_14j');
      if (p.garden.length >= 4) tryUnlock('grand_jardinier');

      const subjTotal = (sId) => Object.entries(p.stats)
        .filter(([k]) => k.endsWith(`_${sId}`))
        .reduce((acc, [, v]) => acc + (v.sessions || 0), 0);
      if (subjTotal('francais') >= 5) tryUnlock('super_lecteur');
      if (subjTotal('maths') >= 5) tryUnlock('roi_calcul');
      if (subjTotal('decouverte') >= 5) tryUnlock('savant_monde');
      if (subjTotal('logique') >= 5) tryUnlock('maitre_memory');

      const cycle = window.Adilou.Config.getLevel(level).cycle;
      if (cycle === 'maternelle') tryUnlock('maternelle_star');
      if (cycle === 'cycle2') tryUnlock('cycle2_star');
      if (cycle === 'cycle3') tryUnlock('cycle3_star');

      const playedSubjects = new Set(Object.keys(p.stats).map(k => k.split('_')[1]));
      if (playedSubjects.size >= 4) tryUnlock('multi_monde');
      if (p.stickers.length >= 15) tryUnlock('collectionneur');
    });
    return { newlyUnlocked, holidayDayCompleted };
  }
};
