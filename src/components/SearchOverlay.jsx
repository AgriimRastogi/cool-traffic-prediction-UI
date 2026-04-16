import { useState } from 'react';
import { Search, X } from 'lucide-react';
import './SearchOverlay.css';

export default function SearchOverlay() {
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  return (
    <div className={`search-overlay glass ${focused ? 'focused' : ''}`} id="map-search">
      <Search size={16} className="search-icon" />
      <input
        type="text"
        className="search-input"
        placeholder="Search location..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {query && (
        <button className="search-clear" onClick={() => setQuery('')}>
          <X size={14} />
        </button>
      )}
    </div>
  );
}
