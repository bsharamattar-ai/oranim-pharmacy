import { useState } from 'react';
import { Search, X } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  placeholder?: string;
}

export function SearchBar({ onSearch, placeholder = 'חפש מוצרים, שירותים...' }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };

  const handleClear = () => {
    setQuery('');
    onSearch('');
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-2xl mx-auto">
      <div
        className={`
          relative flex items-center gap-3 px-6 py-4 rounded-2xl
          bg-white shadow-lg transition-all-smooth
          ${isFocused ? 'ring-4 ring-blue-500/30 shadow-2xl scale-105' : 'hover:shadow-xl'}
        `}
      >
        <Search
          className={`
            flex-shrink-0 transition-all-smooth
            ${isFocused ? 'text-blue-600 scale-110' : 'text-gray-400'}
          `}
          size={24}
        />

        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          className="flex-1 text-lg outline-none placeholder-gray-400 bg-transparent"
        />

        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="
              flex-shrink-0 p-1 rounded-full hover:bg-gray-100
              transition-all-smooth animate-fade-in
            "
          >
            <X className="text-gray-400 hover:text-gray-600" size={20} />
          </button>
        )}

        <button
          type="submit"
          className="
            px-6 py-2 bg-gradient-to-r from-blue-600 to-blue-700
            text-white font-medium rounded-xl
            hover:from-blue-700 hover:to-blue-800
            transition-all-smooth hover:scale-105 hover:shadow-lg
            animate-pulse-glow
          "
        >
          חיפוש
        </button>
      </div>

      {/* Search suggestions dropdown (can be enhanced later) */}
      {query && isFocused && (
        <div className="
          absolute top-full left-0 right-0 mt-2
          bg-white rounded-2xl shadow-2xl overflow-hidden
          animate-fade-in border border-gray-100
        ">
          <div className="p-4 text-sm text-gray-500">
            הקלד לפחות 2 תווים לחיפוש...
          </div>
        </div>
      )}
    </form>
  );
}
