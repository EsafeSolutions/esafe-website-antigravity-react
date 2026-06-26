const fs = require('fs');
const path = require('path');

const cssDir = path.join(__dirname, 'src', 'pages');

const pattern1 = /\.[a-z\-]+ \.offering-card\s*\{[^}]*\}/g;
const pattern2 = /\.[a-z\-]+ \.offering-card:hover\s*\{[^}]*\}/g;
const pattern3 = /\.[a-z\-]+ \.offering-card:hover \.offering-title\s*\{[^}]*\}/g;
const pattern4 = /\.[a-z\-]+ \.offering-title\s*\{[^}]*\}/g;

fs.readdirSync(cssDir).forEach(file => {
    if (file.endsWith('.css')) {
        const filepath = path.join(cssDir, file);
        let content = fs.readFileSync(filepath, 'utf-8');
        
        content = content.replace(pattern1, '');
        content = content.replace(pattern2, '');
        content = content.replace(pattern3, '');
        content = content.replace(pattern4, '');
        
        fs.writeFileSync(filepath, content, 'utf-8');
    }
});
