import os

for root, _, files in os.walk('src'):
    for f in files:
        if f.endswith('.jsx'):
            path = os.path.join(root, f)
            with open(path, 'r', encoding='utf-8') as file:
                lines = file.readlines()
            
            with open(path, 'w', encoding='utf-8') as file:
                for line in lines:
                    if "import React from 'react';" in line:
                        continue
                    if f == 'App.jsx' and "import Placeholder from './pages/Placeholder';" in line:
                        continue
                    if f == 'App.jsx' and "import Placeholder from './Placeholder';" in line:
                        continue
                    if f in ('Clients.jsx', 'Community.jsx') and "import { Link } from 'react-router-dom';" in line:
                        continue
                    file.write(line)
