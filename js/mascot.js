window.Adilou = window.Adilou || {};

window.Adilou.Mascot = {
  render(mood = 'happy', hat = 'explorer', className = '') {
    let eyes = '';
    let mouth = '';
    let extra = '';

    if (mood === 'celebrating') {
      eyes = `
        <path d="M36 52 Q41 46 46 52" stroke="#2b3248" stroke-width="3.6" stroke-linecap="round" fill="none"/>
        <path d="M54 52 Q59 46 64 52" stroke="#2b3248" stroke-width="3.6" stroke-linecap="round" fill="none"/>
      `;
      mouth = `<path d="M42 64 Q50 75 58 64 Z" fill="#e11d48" stroke="#2b3248" stroke-width="2.4" stroke-linejoin="round"/>`;
      extra = `
        <text x="10" y="34" font-size="16">✨</text>
        <text x="78" y="32" font-size="16">⭐</text>
      `;
    } else if (mood === 'thinking') {
      eyes = `
        <circle cx="41" cy="51" r="4.5" fill="#2b3248"/>
        <circle cx="42.5" cy="49.5" r="1.6" fill="#fff"/>
        <circle cx="59" cy="49" r="4.5" fill="#2b3248"/>
        <circle cx="60.5" cy="47.5" r="1.6" fill="#fff"/>
      `;
      mouth = `<ellipse cx="52" cy="66" rx="4.5" ry="3.2" fill="#e11d48" opacity="0.85"/>`;
      extra = `<text x="76" y="34" font-size="17">💡</text>`;
    } else if (mood === 'encouraging') {
      eyes = `
        <circle cx="41" cy="51" r="4.5" fill="#2b3248"/>
        <circle cx="42.5" cy="49.5" r="1.6" fill="#fff"/>
        <circle cx="59" cy="51" r="4.5" fill="#2b3248"/>
        <circle cx="60.5" cy="49.5" r="1.6" fill="#fff"/>
      `;
      mouth = `<path d="M44 65 Q50 70 56 65" stroke="#2b3248" stroke-width="3" stroke-linecap="round" fill="none"/>`;
      extra = `<text x="76" y="38" font-size="16">💪</text>`;
    } else {
      // happy / waving
      eyes = `
        <circle cx="41" cy="51" r="4.8" fill="#2b3248"/>
        <circle cx="42.7" cy="49.2" r="1.7" fill="#fff"/>
        <circle cx="59" cy="51" r="4.8" fill="#2b3248"/>
        <circle cx="60.7" cy="49.2" r="1.7" fill="#fff"/>
      `;
      mouth = `<path d="M42 63 Q50 72 58 63" stroke="#2b3248" stroke-width="3.2" stroke-linecap="round" fill="none"/>`;
      if (mood === 'waving') {
        extra = `<text x="78" y="42" font-size="16">👋</text>`;
      }
    }

    let hatSvg = '';
    if (hat === 'wizard') {
      hatSvg = `
        <path d="M26 30 L50 4 L74 30 Z" fill="#7c3aed" stroke="#4c1d95" stroke-width="2.5" stroke-linejoin="round"/>
        <ellipse cx="50" cy="30" rx="28" ry="6.5" fill="#6d28d9" stroke="#4c1d95" stroke-width="2.2"/>
        <text x="45" y="24" font-size="11">⭐</text>
      `;
    } else if (hat === 'beret') {
      hatSvg = `
        <ellipse cx="48" cy="24" rx="24" ry="11" fill="#ec4899" stroke="#9d174d" stroke-width="2.4" transform="rotate(-10 48 24)"/>
        <rect x="47" y="10" width="4" height="6" rx="2" fill="#9d174d"/>
      `;
    } else if (hat === 'bandana') {
      hatSvg = `
        <path d="M25 32 Q50 20 75 32 L72 40 Q50 30 28 40 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
        <circle cx="36" cy="32" r="2.2" fill="#fff"/>
        <circle cx="50" cy="29" r="2.2" fill="#fff"/>
        <circle cx="64" cy="32" r="2.2" fill="#fff"/>
      `;
    } else if (hat === 'leaf') {
      hatSvg = `
        <path d="M50 26 Q62 6 76 14 Q68 28 50 26 Z" fill="#22c55e" stroke="#15803d" stroke-width="2"/>
        <path d="M50 26 Q38 10 26 16 Q36 28 50 26 Z" fill="#4ade80" stroke="#15803d" stroke-width="2"/>
      `;
    } else if (hat === 'star') {
      hatSvg = `
        <path d="M26 30 Q50 10 74 30" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
        <circle cx="50" cy="22" r="6" fill="#fde047" stroke="#ca8a04" stroke-width="2"/>
      `;
    } else {
      // explorer hat
      hatSvg = `
        <ellipse cx="50" cy="28" rx="28" ry="7" fill="#d97706" stroke="#92400e" stroke-width="2.2"/>
        <path d="M31 27 Q33 11 50 11 Q67 11 69 27 Z" fill="#f59e0b" stroke="#92400e" stroke-width="2.2"/>
        <rect x="31" y="22" width="38" height="4.5" rx="2" fill="#15803d"/>
      `;
    }

    return `
      <svg class="${className}" viewBox="0 0 100 100" role="img" aria-label="Adilou la mascotte">
        <!-- Scarf / shoulders -->
        <path d="M24 94 Q28 74 50 74 Q72 74 76 94 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="2.5"/>
        <path d="M30 78 Q50 86 70 78 L66 86 Q50 93 34 86 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
        <!-- Fox ears -->
        <path d="M23 44 L17 16 L41 31 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M25 38 L22 23 L35 32 Z" fill="#fed7aa"/>
        <path d="M77 44 L83 16 L59 31 Z" fill="#fb923c" stroke="#9a3412" stroke-width="2.5" stroke-linejoin="round"/>
        <path d="M75 38 L78 23 L65 32 Z" fill="#fed7aa"/>
        <!-- Head -->
        <ellipse cx="50" cy="54" rx="29" ry="26" fill="#fb923c" stroke="#9a3412" stroke-width="2.6"/>
        <!-- Cream cheeks -->
        <path d="M23 58 Q36 52 50 61 Q64 52 77 58 Q74 77 50 79 Q26 77 23 58 Z" fill="#fff7ed"/>
        <!-- Blush -->
        <ellipse cx="31" cy="60" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.7"/>
        <ellipse cx="69" cy="60" rx="5.5" ry="3.2" fill="#fda4af" opacity="0.7"/>
        <!-- Eyes & mouth -->
        ${eyes}
        <ellipse cx="50" cy="58" rx="4.2" ry="3.1" fill="#2b3248"/>
        <circle cx="48.8" cy="57" r="1.2" fill="#fff"/>
        ${mouth}
        <!-- Hat -->
        ${hatSvg}
        ${extra}
      </svg>
    `;
  }
};

window.Adilou.SVG = {
  renderColorSwatch(hex, label = '', size = 104) {
    return `
      <div style="display:flex;flex-direction:column;align-items:center;gap:6px;">
        <div style="width:${size}px;height:${size}px;border-radius:26px;background:${hex};border:5px solid #fff;box-shadow:0 8px 18px rgba(0,0,0,0.16);"></div>
        ${label ? `<span style="font-weight:800;font-size:1.1rem;">${label}</span>` : ''}
      </div>
    `;
  },

  renderShape(type, color = '#3b82f6', size = 96) {
    let body = '';
    switch (type) {
      case 'circle':
        body = `<circle cx="50" cy="50" r="38" fill="${color}" stroke="#1e293b" stroke-width="4"/>`;
        break;
      case 'square':
        body = `<rect x="14" y="14" width="72" height="72" rx="6" fill="${color}" stroke="#1e293b" stroke-width="4"/>`;
        break;
      case 'rectangle':
        body = `<rect x="6" y="24" width="88" height="52" rx="6" fill="${color}" stroke="#1e293b" stroke-width="4"/>`;
        break;
      case 'triangle':
        body = `<polygon points="50,12 88,84 12,84" fill="${color}" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>`;
        break;
      case 'diamond':
        body = `<polygon points="50,8 88,50 50,92 12,50" fill="${color}" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>`;
        break;
      case 'star':
        body = `<polygon points="50,8 61,35 90,37 68,56 75,85 50,70 25,85 32,56 10,37 39,35" fill="${color}" stroke="#1e293b" stroke-width="3.6" stroke-linejoin="round"/>`;
        break;
      case 'pentagon':
        body = `<polygon points="50,10 90,39 74,86 26,86 10,39" fill="${color}" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>`;
        break;
      case 'hexagon':
        body = `<polygon points="28,12 72,12 92,50 72,88 28,88 8,50" fill="${color}" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>`;
        break;
      default:
        body = `<circle cx="50" cy="50" r="36" fill="${color}" stroke="#1e293b" stroke-width="4"/>`;
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-label="Forme ${type}">${body}</svg>`;
  },

  renderClock(hours, minutes = 0, size = 148) {
    const hAngle = ((hours % 12) + minutes / 60) * 30 - 90;
    const mAngle = minutes * 6 - 90;
    const hx = 50 + Math.cos(hAngle * Math.PI / 180) * 23;
    const hy = 50 + Math.sin(hAngle * Math.PI / 180) * 23;
    const mx = 50 + Math.cos(mAngle * Math.PI / 180) * 33;
    const my = 50 + Math.sin(mAngle * Math.PI / 180) * 33;

    let nums = '';
    for (let i = 1; i <= 12; i++) {
      const a = (i * 30 - 90) * Math.PI / 180;
      const x = 50 + Math.cos(a) * 36.5;
      const y = 50 + Math.sin(a) * 36.5 + 3.4;
      nums += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1e293b">${i}</text>`;
    }

    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-label="Horloge">
        <circle cx="50" cy="50" r="46" fill="#fff" stroke="#3b82f6" stroke-width="5"/>
        <circle cx="50" cy="50" r="42" fill="none" stroke="#dbeafe" stroke-width="2"/>
        ${nums}
        <line x1="50" y1="50" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#ef4444" stroke-width="4.5" stroke-linecap="round"/>
        <line x1="50" y1="50" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="#1d4ed8" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="50" cy="50" r="4" fill="#1e293b"/>
      </svg>
    `;
  },

  renderFractionPie(numerator, denominator, size = 148, color = '#f97316') {
    const cx = 50, cy = 50, r = 42;
    let slices = '';
    for (let i = 0; i < denominator; i++) {
      const startAngle = (i / denominator) * Math.PI * 2 - Math.PI / 2;
      const endAngle = ((i + 1) / denominator) * Math.PI * 2 - Math.PI / 2;
      const x1 = cx + r * Math.cos(startAngle);
      const y1 = cy + r * Math.sin(startAngle);
      const x2 = cx + r * Math.cos(endAngle);
      const y2 = cy + r * Math.sin(endAngle);
      const largeArc = (endAngle - startAngle) > Math.PI ? 1 : 0;
      const fill = i < numerator ? color : '#f1f5f9';
      if (denominator === 1) {
        slices += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="#1e293b" stroke-width="2.5"/>`;
      } else {
        slices += `<path d="M${cx},${cy} L${x1.toFixed(2)},${y1.toFixed(2)} A${r},${r} 0 ${largeArc},1 ${x2.toFixed(2)},${y2.toFixed(2)} Z" fill="${fill}" stroke="#1e293b" stroke-width="2.4"/>`;
      }
    }
    return `
      <svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-label="Fraction ${numerator} sur ${denominator}">
        ${slices}
      </svg>
    `;
  },

  renderBaseTen(tens, ones) {
    let html = '<div style="display:flex;align-items:flex-end;gap:18px;flex-wrap:wrap;justify-content:center;">';
    if (tens > 0) {
      html += '<div style="display:flex;gap:8px;align-items:flex-end;">';
      for (let t = 0; t < tens; t++) {
        html += `<div style="display:flex;flex-direction:column;border:2px solid #1d4ed8;border-radius:6px;overflow:hidden;box-shadow:0 3px 0 #1e40af;">`;
        for (let b = 0; b < 10; b++) {
          html += `<div style="width:18px;height:10px;background:#60a5fa;border-bottom:1px solid #1d4ed8;"></div>`;
        }
        html += '</div>';
      }
      html += '</div>';
    }
    if (ones > 0) {
      html += '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;align-items:end;">';
      for (let o = 0; o < ones; o++) {
        html += `<div style="width:18px;height:18px;background:#facc15;border:2px solid #b45309;border-radius:4px;"></div>`;
      }
      html += '</div>';
    }
    html += '</div>';
    return html;
  },

  renderGeometryFigure(type, widthVal, heightVal, unit = 'cm') {
    if (type === 'square') {
      return `
        <svg width="210" height="150" viewBox="0 0 210 150" aria-label="Carré de côté ${widthVal} ${unit}">
          <rect x="60" y="25" width="90" height="90" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="4" rx="4"/>
          <rect x="60" y="25" width="12" height="12" fill="none" stroke="#1d4ed8" stroke-width="2"/>
          <text x="105" y="138" text-anchor="middle" font-size="16" font-weight="800" fill="#1e293b">${widthVal} ${unit}</text>
          <text x="30" y="75" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b">${widthVal} ${unit}</text>
        </svg>
      `;
    }
    return `
      <svg width="250" height="150" viewBox="0 0 250 150" aria-label="Rectangle de ${widthVal} par ${heightVal} ${unit}">
        <rect x="52" y="28" width="146" height="82" fill="#bbf7d0" stroke="#15803d" stroke-width="4" rx="4"/>
        <rect x="52" y="28" width="12" height="12" fill="none" stroke="#15803d" stroke-width="2"/>
        <text x="125" y="134" text-anchor="middle" font-size="16" font-weight="800" fill="#1e293b">${widthVal} ${unit}</text>
        <text x="26" y="74" text-anchor="middle" font-size="15" font-weight="800" fill="#1e293b">${heightVal} ${unit}</text>
      </svg>
    `;
  }
};
