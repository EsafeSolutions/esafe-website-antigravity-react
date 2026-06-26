const fs = require('fs');
const path = require('path');

const cssPath = path.join(__dirname, 'src', 'index.css');
let css = fs.readFileSync(cssPath, 'utf-8');

// ═══════════════════════════════════════════════
// 1. HERO: White bg, remove animations
// ═══════════════════════════════════════════════
css = css.replace(
  /\.hero\s*\{\s*min-height:\s*100vh;\s*background-color:\s*var\(--navy-deep\);/,
  '.hero {\n    min-height: 100vh;\n    background-color: var(--white);'
);

// Hero bg grid: remove animation, make subtle for light bg
css = css.replace(
  /animation:\s*gridPulse\s+[^;]+;/g,
  'animation: none;'
);

// Hero orb: remove drift animations
css = css.replace(
  /animation:\s*orbDrift1\s+[^;]+;/g,
  'animation: none;'
);
css = css.replace(
  /animation:\s*orbDrift2\s+[^;]+;/g,
  'animation: none;'
);

// Hero badge: remove fadeInUp animation
css = css.replace(
  /\.hero-badge\s*\{[^}]*animation:\s*fadeInUp[^;]+;/,
  (match) => match.replace(/animation:\s*fadeInUp[^;]+;/, 'animation: none;')
);

// pulse-dot: remove pulsing
css = css.replace(
  /animation:\s*pulseDot\s+[^;]+;/g,
  'animation: none;'
);

// hero-headline: remove fadeInUp
css = css.replace(
  /\.hero-headline\s*\{[^}]*animation:\s*fadeInUp[^;]+;/,
  (match) => match.replace(/animation:\s*fadeInUp[^;]+;/, 'animation: none;')
);

// hero-headline .line-2::after: remove underlineSlide
css = css.replace(
  /animation:\s*underlineSlide\s+[^;]+;/g,
  'animation: none; transform: scaleX(1);'
);

// hero-subtext, hero-cta, hero-stats: remove fadeInUp
css = css.replace(
  /\.hero-subtext\s*\{[^}]*animation:\s*fadeInUp[^;]+;/,
  (match) => match.replace(/animation:\s*fadeInUp[^;]+;/, 'animation: none;')
);
css = css.replace(
  /\.hero-cta\s*\{[^}]*animation:\s*fadeInUp[^;]+;/,
  (match) => match.replace(/animation:\s*fadeInUp[^;]+;/, 'animation: none;')
);
css = css.replace(
  /\.hero-stats\s*\{[^}]*animation:\s*fadeInUp[^;]+;/,
  (match) => match.replace(/animation:\s*fadeInUp[^;]+;/, 'animation: none;')
);

// scroll-indicator: remove fadeInUp and scrollBounce
css = css.replace(
  /\.scroll-indicator\s*\{[^}]*animation:\s*fadeInUp[^;]+;/,
  (match) => match.replace(/animation:\s*fadeInUp[^;]+;/, 'animation: none;')
);
css = css.replace(
  /animation:\s*scrollBounce\s+[^;]+;/g,
  'animation: none;'
);

// Hero headline color: white -> navy
css = css.replace(
  /\.hero-headline\s*\{([^}]*?)color:\s*var\(--white\);/,
  (match) => match.replace('color: var(--white);', 'color: var(--navy);')
);

// Hero subtext color: light -> muted
css = css.replace(
  /\.hero-subtext\s*\{([^}]*?)color:\s*rgba\(255,\s*255,\s*255,\s*0\.65\);/,
  (match) => match.replace('color: rgba(255, 255, 255, 0.65);', 'color: var(--text-muted);')
);

// stat-number color: white -> navy
css = css.replace(
  /\.stat-number\s*\{([^}]*?)color:\s*var\(--white\);/,
  (match) => match.replace('color: var(--white);', 'color: var(--navy);')
);

// stat-label color: light -> muted
css = css.replace(
  /\.stat-label\s*\{([^}]*?)color:\s*rgba\(255,\s*255,\s*255,\s*0\.4\);/,
  (match) => match.replace('color: rgba(255, 255, 255, 0.4);', 'color: var(--text-muted);')
);

// hero-stats border: light -> subtle
css = css.replace(
  /\.hero-stats\s*\{([^}]*?)border-top:\s*1px\s+solid\s+rgba\(255,\s*255,\s*255,\s*0\.1\);/,
  (match) => match.replace(
    'border-top: 1px solid rgba(255, 255, 255, 0.1);',
    'border-top: 1px solid rgba(15, 23, 42, 0.08);'
  )
);

// badge-text color: teal-pale -> navy
css = css.replace(
  /\.badge-text\s*\{([^}]*?)color:\s*var\(--teal-pale\);/,
  (match) => match.replace('color: var(--teal-pale);', 'color: var(--navy);')
);

// hero-badge: light bg
css = css.replace(
  /\.hero-badge\s*\{([^}]*?)background:\s*linear-gradient\(90deg,\s*rgba\(0,\s*184,\s*169,\s*0\.15\)\s*0%,\s*rgba\(255,\s*255,\s*255,\s*0\.03\)\s*100%\);/,
  (match) => match.replace(
    'background: linear-gradient(90deg, rgba(0, 184, 169, 0.15) 0%, rgba(255, 255, 255, 0.03) 100%);',
    'background: linear-gradient(90deg, rgba(13, 148, 136, 0.08) 0%, rgba(15, 23, 42, 0.03) 100%);'
  )
);

// hero bg grid: light grid lines
css = css.replace(
  /\.hero-bg-grid\s*\{([^}]*?)background-image:\s*\n?\s*linear-gradient\(rgba\(0,\s*184,\s*169,\s*0\.04\)/,
  (match) => match.replace(
    'linear-gradient(rgba(0, 184, 169, 0.04)',
    'linear-gradient(rgba(15, 23, 42, 0.03)'
  )
);

// scroll-text and scroll-arrow: dark color
css = css.replace(
  /\.scroll-text\s*\{([^}]*?)color:\s*rgba\(255,\s*255,\s*255,\s*0\.4\);/,
  (match) => match.replace('color: rgba(255, 255, 255, 0.4);', 'color: var(--text-muted);')
);
css = css.replace(
  /\.scroll-arrow\s*\{([^}]*?)color:\s*rgba\(255,\s*255,\s*255,\s*0\.4\);/,
  (match) => match.replace('color: rgba(255, 255, 255, 0.4);', 'color: var(--text-muted);')
);

// Float card front: light bg
css = css.replace(
  /\.float-card-front\s*\{([^}]*?)background:\s*rgba\(255,\s*255,\s*255,\s*0\.06\);/,
  (match) => match.replace(
    'background: rgba(255, 255, 255, 0.06);',
    'background: rgba(255, 255, 255, 0.9);'
  )
);
css = css.replace(
  /\.float-card-front\s*\{([^}]*?)border:\s*1px\s+solid\s+rgba\(255,\s*255,\s*255,\s*0\.12\);/,
  (match) => match.replace(
    'border: 1px solid rgba(255, 255, 255, 0.12);',
    'border: 1px solid rgba(15, 23, 42, 0.08);'
  )
);

// card-title-sub: readable color
css = css.replace(
  /\.card-title-sub\s*\{([^}]*?)color:\s*rgba\(255,\s*255,\s*255,\s*0\.7\);/,
  (match) => match.replace('color: rgba(255, 255, 255, 0.7);', 'color: var(--text-muted);')
);

// ═══════════════════════════════════════════════
// 2. ECOSYSTEM HERO: White bg, remove animations
// ═══════════════════════════════════════════════
css = css.replace(
  /\.hero-ecosystem\s*\{([^}]*?)background-color:\s*var\(--eco-dark\);/,
  (match) => match.replace('background-color: var(--eco-dark);', 'background-color: var(--white);')
);
css = css.replace(
  /\.hero-ecosystem\s*\{([^}]*?)color:\s*#ffffff;/,
  (match) => match.replace('color: #ffffff;', 'color: var(--navy);')
);

// eco-bg-glow: subtle teal for light
css = css.replace(
  /\.eco-bg-glow\s*\{([^}]*?)background:\s*radial-gradient\(circle,\s*var\(--eco-glow\)\s*0%,\s*transparent\s*70%\);/,
  (match) => match.replace(
    'background: radial-gradient(circle, var(--eco-glow) 0%, transparent 70%);',
    'background: radial-gradient(circle, rgba(13, 148, 136, 0.06) 0%, transparent 70%);'
  )
);

// business-owner-silhouette: light bg
css = css.replace(
  /\.business-owner-silhouette\s*\{([^}]*?)background:\s*rgba\(255,\s*255,\s*255,\s*0\.1\);/,
  (match) => match.replace(
    'background: rgba(255, 255, 255, 0.1);',
    'background: rgba(15, 23, 42, 0.06);'
  )
);

// problem-tag: remove float-tag animation, use light styling
css = css.replace(
  /animation:\s*float-tag\s+[^;]+;/g,
  'animation: none;'
);

// problem-tag: light styling
css = css.replace(
  /\.problem-tag\s*\{([^}]*?)background:\s*rgba\(255,\s*60,\s*60,\s*0\.15\);/,
  (match) => match.replace(
    'background: rgba(255, 60, 60, 0.15);',
    'background: rgba(239, 68, 68, 0.08);'
  )
);
css = css.replace(
  /\.problem-tag\s*\{([^}]*?)border:\s*1px\s+solid\s+rgba\(255,\s*60,\s*60,\s*0\.3\);/,
  (match) => match.replace(
    'border: 1px solid rgba(255, 60, 60, 0.3);',
    'border: 1px solid rgba(239, 68, 68, 0.2);'
  )
);
css = css.replace(
  /\.problem-tag\s*\{([^}]*?)color:\s*#ffbaba;/,
  (match) => match.replace('color: #ffbaba;', 'color: #dc2626;')
);

// orbit-spin: remove animation
css = css.replace(
  /animation:\s*orbit-spin\s+[^;]+;/g,
  'animation: none;'
);
// counter-spin: remove animation
css = css.replace(
  /animation:\s*counter-spin\s+[^;]+;/g,
  'animation: none;'
);

// eco-orbit-ring: light border
css = css.replace(
  /\.eco-orbit-ring\s*\{([^}]*?)border:\s*1px\s+dashed\s+rgba\(255,\s*255,\s*255,\s*0\.1\);/,
  (match) => match.replace(
    'border: 1px dashed rgba(255, 255, 255, 0.1);',
    'border: 1px dashed rgba(15, 23, 42, 0.08);'
  )
);

// eco-node: light bg
css = css.replace(
  /\.eco-node\s*\{([^}]*?)background:\s*rgba\(29,\s*192,\s*175,\s*0\.1\);/,
  (match) => match.replace(
    'background: rgba(29, 192, 175, 0.1);',
    'background: rgba(13, 148, 136, 0.06);'
  )
);

// eco-details-panel: light bg
css = css.replace(
  /\.eco-details-panel\s*\{([^}]*?)background:\s*rgba\(40,\s*40,\s*40,\s*0\.8\);/,
  (match) => match.replace(
    'background: rgba(40, 40, 40, 0.8);',
    'background: rgba(255, 255, 255, 0.95);'
  )
);
css = css.replace(
  /\.eco-details-panel\s*\{([^}]*?)border:\s*1px\s+solid\s+rgba\(255,\s*255,\s*255,\s*0\.1\);/,
  (match) => match.replace(
    'border: 1px solid rgba(255, 255, 255, 0.1);',
    'border: 1px solid rgba(15, 23, 42, 0.06);'
  )
);

// eco-detail list li color
css = css.replace(
  /#eco-detail-list\s+li\s*\{([^}]*?)color:\s*#fff;/,
  (match) => match.replace('color: #fff;', 'color: var(--text-main);')
);

// eco-logo: remove glow filter
css = css.replace(
  /\.eco-logo\s*\{([^}]*?)filter:\s*drop-shadow\([^)]+\);/,
  (match) => match.replace(
    /filter:\s*drop-shadow\([^)]+\);/,
    'filter: none;'
  )
);

// node-icon, node-label: dark text
css = css.replace(
  /\.node-icon\s*\{([^}]*?)color:\s*#fff;/,
  (match) => match.replace('color: #fff;', 'color: var(--navy);')
);
css = css.replace(
  /\.node-label\s*\{([^}]*?)color:\s*#ccc;/,
  (match) => match.replace('color: #ccc;', 'color: var(--text-muted);')
);

// eco-core-subtitle
css = css.replace(
  /\.eco-core-subtitle\s*\{([^}]*?)color:\s*#cccccc;/,
  (match) => match.replace('color: #cccccc;', 'color: var(--text-muted);')
);

// ═══════════════════════════════════════════════
// 3. MOBILE NAV: White bg
// ═══════════════════════════════════════════════
css = css.replace(
  /\.mobile-nav-overlay\s*\{([^}]*?)background-color:\s*var\(--navy-deep\);/,
  (match) => match.replace(
    'background-color: var(--navy-deep);',
    'background-color: rgba(255, 255, 255, 0.98);'
  )
);

// mobile-nav-links a color: white -> navy (the links are white by default for dark bg)
// We'll handle this after by adding a rule

// ═══════════════════════════════════════════════
// 4. FOOTER: Elegant light footer
// ═══════════════════════════════════════════════
css = css.replace(
  /\.site-footer\s*\{([^}]*?)background-color:\s*var\(--navy-deep\);/,
  (match) => match.replace(
    'background-color: var(--navy-deep);',
    'background-color: var(--bg-light);'
  )
);
css = css.replace(
  /\.site-footer\s*\{([^}]*?)border-top:\s*1px\s+solid\s+rgba\(0,\s*184,\s*169,\s*0\.2\);/,
  (match) => match.replace(
    'border-top: 1px solid rgba(0, 184, 169, 0.2);',
    'border-top: 1px solid rgba(15, 23, 42, 0.06);'
  )
);

// ═══════════════════════════════════════════════
// 5. CTA BANNER: Soft light gradient
// ═══════════════════════════════════════════════
css = css.replace(
  /\.cta-banner\s*\{([^}]*?)background:\s*linear-gradient\(135deg,\s*var\(--navy\),\s*#162060\);/,
  (match) => match.replace(
    'background: linear-gradient(135deg, var(--navy), #162060);',
    'background: linear-gradient(135deg, #f0fdfa, #e0f2fe);'
  )
);

// Float-card-back: light bg
css = css.replace(
  /\.float-card-back\s*\{([^}]*?)background:\s*var\(--navy\);/,
  (match) => match.replace(
    'background: var(--navy);',
    'background: var(--white);'
  )
);

// ═══════════════════════════════════════════════
// 6. REMOVE ALL FLOAT/ORBIT KEYFRAME ANIMATIONS from hero area
// ═══════════════════════════════════════════════
css = css.replace(
  /animation:\s*float-blob\s+[^;]+;/g,
  'animation: none;'
);
css = css.replace(
  /animation:\s*float-bg-anim\s+[^;]+;/g,
  'animation: none;'
);
css = css.replace(
  /animation:\s*float-orb\s+[^;]+;/g,
  'animation: none;'
);

// ═══════════════════════════════════════════════
// 7. Add global light mode overrides at end
// ═══════════════════════════════════════════════
const lightOverrides = `
/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
   GLOBAL LIGHT MODE — WHITE BACKGROUNDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */

/* Mobile nav links readable on white bg */
.mobile-nav-links a {
    color: var(--navy);
    font-weight: 600;
}

/* Footer text colors for light bg */
.site-footer,
.site-footer a,
.footer-desc,
.footer-links a,
.footer-bottom {
    color: var(--text-main);
}

.footer-title {
    color: var(--navy);
}

.footer-links a:hover {
    color: var(--teal);
}

.footer-bottom {
    border-top-color: rgba(15, 23, 42, 0.06);
}

/* CTA banner text on light gradient */
.cta-banner h2,
.cta-banner .cta-title {
    color: var(--navy);
}

.cta-banner p,
.cta-banner .cta-desc {
    color: var(--text-muted);
}

/* CTA glow: subtle for light bg */
.cta-glow {
    background: radial-gradient(circle, rgba(13, 148, 136, 0.06) 0%, transparent 70%);
}

/* Hamburger lines always dark */
.hamburger .line {
    background-color: var(--navy);
}

/* Header nav: always readable */
.nav-link {
    color: var(--navy) !important;
}

/* Sector headers: white bg */
.sector-header {
    background-color: var(--white);
}
`;

css += lightOverrides;

fs.writeFileSync(cssPath, css, 'utf-8');
console.log('Light mode CSS applied successfully.');
