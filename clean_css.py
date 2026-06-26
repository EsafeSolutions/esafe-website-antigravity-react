import os
import re

css_dir = r"z:\Antigravity\esafe-website-antigravity-react\src\pages"

pattern1 = re.compile(r'\.[a-z\-]+ \.offering-card\s*\{[^}]*\}', re.DOTALL)
pattern2 = re.compile(r'\.[a-z\-]+ \.offering-card:hover\s*\{[^}]*\}', re.DOTALL)
pattern3 = re.compile(r'\.[a-z\-]+ \.offering-card:hover \.offering-title\s*\{[^}]*\}', re.DOTALL)
pattern4 = re.compile(r'\.[a-z\-]+ \.offering-title\s*\{[^}]*\}', re.DOTALL)

for f in os.listdir(css_dir):
    if f.endswith('.css'):
        filepath = os.path.join(css_dir, f)
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
        
        content = pattern1.sub('', content)
        content = pattern2.sub('', content)
        content = pattern3.sub('', content)
        content = pattern4.sub('', content)
        
        with open(filepath, 'w', encoding='utf-8') as file:
            file.write(content)
