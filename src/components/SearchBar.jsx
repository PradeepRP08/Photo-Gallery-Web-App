import React, { memo, useCallback } from 'react';

const SearchBar = ({ value, onChange }) => {
  const handleChange = useCallback((e) => {
    onChange(e.target.value);
  }, [onChange]);

  return (
    <div className="max-w-xl mx-auto mb-8 px-4 sm:px-0">
      <div className="relative shadow-sm rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          value={value}
          onChange={handleChange}
          placeholder="Search by author name..."
          className="w-full pl-11 pr-4 py-4 border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-gray-900"
        />
      </div>
    </div>
  );
};

// Memoize to prevent re-rendering when the gallery updates
export default memo(SearchBar);
