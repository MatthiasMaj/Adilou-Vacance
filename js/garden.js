window.Adilou = window.Adilou || {};

window.Adilou.Garden = {
  selectedTool: 'water', // 'water' | itemId
  shopCategory: 'seeds',

  open() {
    window.Adilou.App.showScreen('garden');
    this.render();
  },

  render() {
    const container = document.getElementById('screen-garden');
    const profile = window.Adilou.Storage.getActiveProfile();
    if (!container || !profile) return;

    const selectedItem = this.selectedTool !== 'water'
      ? window.Adilou.Config.getGardenItem(this.selectedTool)
      : null;

    const plots = [];
    for (let i = 0; i < 8; i++) {
      const placed = profile.garden.find(g => g.slotType === 'plot' && g.slotIndex === i);
      if (placed) {
        const def = window.Adilou.Config.getGardenItem(placed.itemId);
        const emoji = def ? def.stages[placed.stage] : '🌱';
        const cap = placed.stage >= 2 ? 'Fleurie ! ✨' : 'Arrose-moi 💧';
        plots.push(`
          <button type="button" class="garden-plot" data-plot-idx="${i}" title="${def ? def.name : 'Plante'}">
            <span class="plot-emoji stage-${placed.stage}">${emoji}</span>
            <span class="plot-caption">${cap}</span>
          </button>`);
      } else {
        plots.push(`
          <button type="button" class="garden-plot" data-plot-idx="${i}" title="Parcelle vide">
            <span class="plot-plus">${selectedItem && selectedItem.category === 'seeds' ? selectedItem.stages[0] : '+'}</span>
            <span class="plot-caption">${selectedItem && selectedItem.category === 'seeds' ? 'Planter ici' : 'Vide'}</span>
          </button>`);
      }
    }

    const decors = [];
    for (let i = 0; i < 4; i++) {
      const placed = profile.garden.find(g => g.slotType === 'decor' && g.slotIndex === i);
      if (placed) {
        const def = window.Adilou.Config.getGardenItem(placed.itemId);
        decors.push(`
          <button type="button" class="decor-spot filled" data-decor-idx="${i}" title="${def ? def.name : ''}">
            <span class="decor-emoji">${def ? def.emoji : '✨'}</span>
            <span>${def ? def.name : ''}</span>
          </button>`);
      } else {
        decors.push(`
          <button type="button" class="decor-spot" data-decor-idx="${i}" title="Emplacement libre">
            <span style="font-size:1.7rem;">➕</span>
            <span>Déco / Ami</span>
          </button>`);
      }
    }

    container.innerHTML = `
      <div class="garden-world">
        <div class="garden-header">
          <button type="button" class="btn btn-cream" id="garden-back-btn">⬅️ Retour au Village</button>
          <div class="page-title-card">
            <span style="font-size:1.7rem;">🌻</span>
            <h1>Mon Jardin Magique</h1>
          </div>
          <button type="button" class="btn btn-orange" id="garden-shop-btn">🛒 Boutique (${profile.coins} ☀️)</button>
        </div>

        <div class="garden-toolbar">
          <button type="button" class="tool-btn ${this.selectedTool === 'water' ? 'active' : ''}" id="tool-water-btn">
            <span>💧</span> Arrosoir magique
          </button>
          ${selectedItem ? `
            <span class="tool-btn active">
              ${selectedItem.stages ? selectedItem.stages[2] : selectedItem.emoji}
              À placer : ${selectedItem.name}
            </span>
            <button type="button" class="btn btn-cream btn-sm" id="tool-cancel-btn">Annuler</button>
          ` : `
            <span style="font-weight:700;color:#475569;">
              Clique sur une plante avec l’arrosoir pour la faire grandir !
            </span>
          `}
        </div>

        <div class="garden-scene">
          <div class="garden-fence-area">
            <span class="garden-section-label">🌱 Mes 8 parcelles fleuries</span>
            <div class="garden-plots">${plots.join('')}</div>
          </div>

          <div class="garden-fence-area">
            <span class="garden-section-label">🦋 Mes décorations & petits compagnons</span>
            <div class="garden-decor-spots">${decors.join('')}</div>
          </div>
        </div>
      </div>
    `;

    document.getElementById('garden-back-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      window.Adilou.Village.open();
    });

    document.getElementById('garden-shop-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.openShop();
    });

    document.getElementById('tool-water-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.selectedTool = 'water';
      this.render();
    });

    document.getElementById('tool-cancel-btn')?.addEventListener('click', () => {
      window.Adilou.Audio.playClick();
      this.selectedTool = 'water';
      this.render();
    });

    container.querySelectorAll('[data-plot-idx]').forEach(btn => {
      btn.addEventListener('click', () => this.onPlotClick(Number(btn.dataset.plotIdx), btn));
    });

    container.querySelectorAll('[data-decor-idx]').forEach(btn => {
      btn.addEventListener('click', () => this.onDecorClick(Number(btn.dataset.decorIdx)));
    });
  },

  onPlotClick(idx, btnEl) {
    const profile = window.Adilou.Storage.getActiveProfile();
    const existing = profile.garden.find(g => g.slotType === 'plot' && g.slotIndex === idx);

    if (!existing) {
      if (this.selectedTool !== 'water') {
        const item = window.Adilou.Config.getGardenItem(this.selectedTool);
        if (item && item.category === 'seeds') {
          if (profile.coins < item.price) {
            window.Adilou.App.toast('Pas assez de soleils ! Fais une aventure.');
            return;
          }
          window.Adilou.Storage.updateActive(p => {
            p.coins -= item.price;
            p.garden.push({ slotType: 'plot', slotIndex: idx, itemId: item.id, stage: 0 });
          });
          const unlocked = window.Adilou.Storage.unlockSticker('graine_plantee');
          window.Adilou.Audio.playSuccess();
          window.Adilou.App.updateHUD(true);
          window.Adilou.App.toast(`🌱 ${item.name} planté ! Arrose-le pour le faire pousser.`);
          if (unlocked) window.Adilou.App.toast('🎉 Autocollant débloqué : Main Verte !');
          this.selectedTool = 'water';
          this.render();
          return;
        }
      }
      this.shopCategory = 'seeds';
      this.openShop();
      return;
    }

    // Watering existing plant
    if (existing.stage < 2) {
      window.Adilou.Audio.playWater();
      const splash = document.createElement('span');
      splash.className = 'water-splash';
      splash.textContent = '💧';
      btnEl.appendChild(splash);

      setTimeout(() => {
        window.Adilou.Storage.updateActive(p => {
          const item = p.garden.find(g => g.slotType === 'plot' && g.slotIndex === idx);
          if (item && item.stage < 2) item.stage += 1;
        });
        const updated = window.Adilou.Storage.getActiveProfile().garden.find(g => g.slotType === 'plot' && g.slotIndex === idx);
        if (updated && updated.stage === 2) {
          window.Adilou.Audio.playSuccess();
          window.Adilou.App.launchConfetti();
          const unlocked = window.Adilou.Storage.unlockSticker('fleur_eclot');
          window.Adilou.App.toast(unlocked ? '🌻 Fleur épanouie ! Nouvel autocollant débloqué !' : '🌻 Magnifique ! Ta plante est grande et fleurie !');
        }
        this.render();
      }, 360);
    } else {
      window.Adilou.Audio.playPop();
      window.Adilou.App.toast('✨ Cette plante brille déjà de mille feux !');
    }
  },

  onDecorClick(idx) {
    const profile = window.Adilou.Storage.getActiveProfile();
    const existing = profile.garden.find(g => g.slotType === 'decor' && g.slotIndex === idx);
    if (existing) {
      const def = window.Adilou.Config.getGardenItem(existing.itemId);
      window.Adilou.Audio.playPop();
      const msg = def && def.sound ? def.sound : `${def ? def.name : 'Déco'} rend ton jardin superbe !`;
      window.Adilou.App.toast(msg);
      window.Adilou.Audio.speak(msg);
      return;
    }

    if (this.selectedTool !== 'water') {
      const item = window.Adilou.Config.getGardenItem(this.selectedTool);
      if (item && (item.category === 'decors' || item.category === 'companions')) {
        if (profile.coins < item.price) {
          window.Adilou.App.toast('Pas assez de soleils !');
          return;
        }
        window.Adilou.Storage.updateActive(p => {
          p.coins -= item.price;
          p.garden.push({ slotType: 'decor', slotIndex: idx, itemId: item.id, stage: 2 });
        });
        if (item.category === 'companions') window.Adilou.Storage.unlockSticker('compagnon_jardin');
        if (item.category === 'decors') window.Adilou.Storage.unlockSticker('decor_jardin');
        window.Adilou.Audio.playSuccess();
        window.Adilou.App.updateHUD(true);
        window.Adilou.App.toast(`✨ ${item.name} est arrivé dans ton jardin !`);
        this.selectedTool = 'water';
        this.render();
        return;
      }
    }

    this.shopCategory = 'companions';
    this.openShop();
  },

  openShop() {
    const profile = window.Adilou.Storage.getActiveProfile();
    const items = window.Adilou.Config.GARDEN_CATALOG[this.shopCategory] || [];

    const html = `
      <h2 style="margin:0 0 6px;font-size:1.7rem;font-weight:900;">🛒 Boutique du Jardin</h2>
      <p style="margin:0 0 12px;font-weight:700;color:#c2410c;">Tu possèdes : <strong>${profile.coins} soleils ☀️</strong></p>
      <div class="shop-tabs">
        <button type="button" class="btn btn-sm ${this.shopCategory === 'seeds' ? 'btn-green' : 'btn-cream'}" data-shop-cat="seeds">🌱 Graines</button>
        <button type="button" class="btn btn-sm ${this.shopCategory === 'decors' ? 'btn-orange' : 'btn-cream'}" data-shop-cat="decors">⛲ Décos</button>
        <button type="button" class="btn btn-sm ${this.shopCategory === 'companions' ? 'btn-pink' : 'btn-cream'}" data-shop-cat="companions">🦋 Amis</button>
      </div>
      <div class="shop-grid">
        ${items.map(it => {
          const canAfford = profile.coins >= it.price;
          return `
            <div class="shop-item">
              <span class="shop-item-emoji">${it.stages ? it.stages[2] : it.emoji}</span>
              <span class="shop-item-name">${it.name}</span>
              <span style="font-size:0.78rem;color:#64748b;">${it.desc}</span>
              <button type="button" class="btn btn-sm ${canAfford ? 'btn-yellow' : 'btn-cream'}" data-buy-id="${it.id}" ${canAfford ? '' : 'disabled'}>
                ${it.price} ☀️
              </button>
            </div>`;
        }).join('')}
      </div>
      <div style="margin-top:18px;">
        <button type="button" class="btn btn-cream" id="shop-close-btn">Fermer</button>
      </div>
    `;

    window.Adilou.App.openModal(html);

    document.querySelectorAll('[data-shop-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        this.shopCategory = btn.dataset.shopCat;
        this.openShop();
      });
    });

    document.querySelectorAll('[data-buy-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        window.Adilou.Audio.playClick();
        this.selectedTool = btn.dataset.buyId;
        window.Adilou.App.closeModal();
        this.render();
        window.Adilou.App.toast('Clique sur un emplacement libre pour le poser !');
      });
    });

    document.getElementById('shop-close-btn')?.addEventListener('click', () => {
      window.Adilou.App.closeModal();
    });
  }
};
