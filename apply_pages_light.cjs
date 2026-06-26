const fs = require('fs');
const path = require('path');

const pagesDir = path.join(__dirname, 'src', 'pages');

// For each page CSS, convert dark backgrounds to white
const replacements = [
  // Sector headers: dark gradient -> clean white
  { from: /background:\s*linear-gradient\(135deg,\s*#1a0b2e,\s*var\(--navy\)\);/g, to: 'background: var(--white);' },
  { from: /background-color:\s*var\(--navy\);/g, to: 'background-color: var(--white);' },
  { from: /background-color:\s*var\(--navy-deep\);/g, to: 'background-color: var(--white);' },
  { from: /background:\s*#0A1128;/g, to: 'background: var(--bg-light);' },
  
  // Sector title/subtitle white text -> navy
  { from: /\.sector-title\s*\{([^}]*?)color:\s*#fff;/g, to: (m) => m.replace('color: #fff;', 'color: var(--navy);') },
  { from: /\.sector-subtitle\s*\{([^}]*?)color:\s*rgba\(255,\s*255,\s*255,\s*0\.[67]\);/g, to: (m) => m.replace(/color:\s*rgba\(255,\s*255,\s*255,\s*0\.[67]\);/, 'color: var(--text-muted);') },

  // Specific hero page backgrounds with color: white -> navy
  { from: /color:\s*#fff\b/g, to: 'color: var(--navy)' },
  { from: /color:\s*white\b/g, to: 'color: var(--navy)' },
  { from: /color:\s*#ffffff/gi, to: 'color: var(--navy)' },
  
  // border colors using rgba white -> subtle dark
  { from: /border:\s*1px\s+solid\s+rgba\(255,\s*255,\s*255,\s*0\.\d+\)/g, to: 'border: 1px solid rgba(15, 23, 42, 0.08)' },
  
  // badges/pills with rgba white bg -> light teal
  { from: /background:\s*rgba\(255,\s*255,\s*255,\s*0\.1\)/g, to: 'background: rgba(13, 148, 136, 0.06)' },
  { from: /background:\s*rgba\(255,\s*255,\s*255,\s*0\.15\)/g, to: 'background: rgba(13, 148, 136, 0.08)' },
];

fs.readdirSync(pagesDir).forEach(file => {
  if (!file.endsWith('.css')) return;
  const filepath = path.join(pagesDir, file);
  let content = fs.readFileSync(filepath, 'utf-8');
  
  for (const r of replacements) {
    if (typeof r.to === 'function') {
      content = content.replace(r.from, r.to);
    } else {
      content = content.replace(r.from, r.to);
    }
  }
  
  fs.writeFileSync(filepath, content, 'utf-8');
});

console.log('Page CSS files converted to light mode.');
