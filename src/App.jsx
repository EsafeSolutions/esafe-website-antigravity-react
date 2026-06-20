import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Placeholder from './pages/Placeholder';
import Products from './pages/Products';
import About from './pages/About';
import Careers from './pages/Careers';
import Community from './pages/Community';
import Blog from './pages/Blog';
import Clients from './pages/Clients';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/who-we-are" element={<Placeholder title="Who We Are" />} />
      <Route path="/about" element={<About />} />
      <Route path="/strategy" element={<Placeholder title="Business Labs - Strategy &amp; Research" />} />
      <Route path="/technology" element={<Placeholder title="Evolve - Technology Solutions" />} />
      <Route path="/envision" element={<Placeholder title="Envision - Marketing &amp; Design" />} />
      <Route path="/hr" element={<Placeholder title="Elevate - HR Management" />} />
      <Route path="/finance" element={<Placeholder title="Ensure - Finance Solutions" />} />
      <Route path="/engage" element={<Placeholder title="Engage - Sales &amp; Call Center" />} />
      <Route path="/products" element={<Products />} />
      <Route path="/careers" element={<Careers />} />
      <Route path="/community" element={<Community />} />
      <Route path="/clients" element={<Clients />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

export default App;
