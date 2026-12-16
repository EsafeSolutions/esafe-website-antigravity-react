import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const dummyData = [
{ id: 11, title: 'All-in-One Distribution Manager', category: 'Products', link: '/distribution-manager' },
{ id: 12, title: 'Project Manager & Planning', category: 'Products', link: '/project-manager' },
{ id: 13, title: 'CashFlow & Finance Manager', category: 'Products', link: '/cashflow-finance' },
{ id: 14, title: 'MBCI Community Management', category: 'Products', link: '/mbci' },
{ id: 15, title: 'All ESafe Products', category: 'Products', link: '/products' },
  { id: 1, title: 'Business Labs - Strategy & Research', category: 'Services', link: '/strategy' },
  { id: 2, title: 'Enterprise ERP', category: 'Products', link: '/products#erp' },
  { id: 3, title: 'Retail POS Systems', category: 'Products', link: 'https://pos.esafe.lk' },
  { id: 4, title: 'Evolve - Technology Solutions', category: 'Services', link: '/technology' },
  { id: 5, title: 'About Us', category: 'Company', link: '/about' },
  { id: 6, title: 'Elevate - HR Management', category: 'Services', link: '/hr' },
  { id: 7, title: 'Ensure - Finance Solutions', category: 'Services', link: '/finance' },
  { id: 8, title: 'Envision - Marketing & Design', category: 'Services', link: '/envision' },
  { id: 9, title: 'Engage - Sales & Call Center', category: 'Services', link: '/engage' },
  { id: 10, title: 'AI Customer Chatbot', category: 'Products', link: '/technology' },
];

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const filteredResults = query
    ? dummyData.filter(item => item.title.toLowerCase().includes(query.toLowerCase()))
    : [];



  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex(prev => (prev < filteredResults.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex(prev => (prev > 0 ? prev - 1 : prev));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && selectedIndex < filteredResults.length) {
        handleSelect(filteredResults[selectedIndex]);
      } else if (filteredResults.length > 0) {
        handleSelect(filteredResults[0]);
      }
    }
  };

  const handleSelect = (item) => {
    if (item.link.startsWith('https:')) window.location.assign(item.link);
    else navigate(item.link);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="search-modal-backdrop active" onClick={onClose}>
      <div className="search-modal-container" onClick={e => e.stopPropagation()}>
        <div className="search-input-wrapper">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <path d="m21 21-4.3-4.3"/>
          </svg>
          <input
            ref={inputRef}
            type="text"
            placeholder="Search for products, services, or pages..."
            value={query}
            onChange={e => { setQuery(e.target.value); setSelectedIndex(-1); }}
            onKeyDown={handleKeyDown}
          />
          <div className="search-keyboard-hint">ESC to close</div>
        </div>

        {query.length > 0 && (
          <div className="search-results-container">
            {filteredResults.length > 0 ? (
              filteredResults.map((item, index) => (
                <div
                  key={item.id}
                  className={`search-result-item ${index === selectedIndex ? 'selected' : ''}`}
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(index)}
                  style={{ cursor: 'pointer', padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                >
                  <div className="search-result-title" style={{ fontWeight: '600', color: 'var(--navy)' }}>{item.title}</div>
                  <div className="search-result-category" style={{ fontSize: '0.75rem', color: '#2563EB', background: '#e0f2fe', padding: '2px 8px', borderRadius: '4px' }}>{item.category}</div>
                </div>
              ))
            ) : (
              <div className="search-no-results" style={{ padding: '24px', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No results found for "{query}"
              </div>
            )}
          </div>
        )}

        {!query && (
          <div className="search-empty-state" style={{ padding: '24px' }}>
            <div className="trending-searches">
              <p style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-secondary)', textTransform: 'uppercase', marginBottom: '12px' }}>Trending Searches</p>
              <div style={{display: 'flex', gap: '8px', flexWrap: 'wrap'}}>
                 {dummyData.slice(0, 4).map(item => (
                   <span key={item.id} onClick={() => handleSelect(item)} style={{ background: '#F4F6FB', color: '#2563EB', padding: '6px 12px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600', cursor: 'pointer', transition: 'background 0.2s' }} onMouseEnter={e => e.target.style.background = '#e0f2fe'} onMouseLeave={e => e.target.style.background = '#F4F6FB'}>
                     {item.title}
                   </span>
                 ))}
              </div>
            </div>
            
            <button className="search-ai-trigger" onClick={() => alert('AI Search coming soon!')} style={{ marginTop: '24px', display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', background: 'var(--navy)', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '600' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/>
              </svg>
              Ask AI Assistant
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchModal;
