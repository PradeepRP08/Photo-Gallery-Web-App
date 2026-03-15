import React, { useState, useReducer, useEffect, useMemo, useCallback } from 'react';
import useFetchPhotos from './hooks/useFetchPhotos';
import favouriteReducer from './reducers/favouriteReducer';
import { getFavourites, saveFavourites } from './utils/localStorage';

// Components
import SearchBar from './components/SearchBar';
import Gallery from './components/Gallery';
import Loader from './components/Loader';

function App() {
  // 1. Data Fetching Hook
  const { photos, loading, error } = useFetchPhotos(30);
  
  // 2. Local State
  const [searchQuery, setSearchQuery] = useState('');
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);
  
  // 3. Reducer Initialization
  const [favourites, dispatch] = useReducer(favouriteReducer, [], (initialFallback) => {
    const cachedData = getFavourites();
    return cachedData.length > 0 ? cachedData : initialFallback;
  });

  // 4. Persistence Hook
  useEffect(() => {
    saveFavourites(favourites);
  }, [favourites]);

  // 5. Performance Handlers
  const handleToggleFavourite = useCallback((photo) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: photo });
  }, []);

  const handleSearchChange = useCallback((value) => {
    setSearchQuery(value);
  }, []);

  const toggleFavouritesView = useCallback(() => {
    setShowFavouritesOnly(prev => !prev);
  }, []);

  // 6. Memoized Filter Logic
  const filteredPhotos = useMemo(() => {
    // Determine pool of photos to display based on active view mode
    const sourceImages = showFavouritesOnly ? favourites : photos;
    
    // Return early if there is no query
    if (!searchQuery.trim()) return sourceImages;
    
    const query = searchQuery.toLowerCase();
    
    // Search strictly locally matching Author name
    return sourceImages.filter(photo => 
      photo.author.toLowerCase().includes(query)
    );
  }, [photos, favourites, searchQuery, showFavouritesOnly]);

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      
      {/* Navigation & Header */}
      <header className="bg-white sticky top-0 z-30 shadow-sm border-b border-gray-100 mb-8 sm:mb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2.5 rounded-xl shadow-inner shadow-blue-400/50">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">
              Photo Gallery
            </h1>
          </div>

          <button 
            onClick={toggleFavouritesView}
            className={`flex items-center gap-2.5 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
              showFavouritesOnly 
                ? 'bg-rose-500 text-white shadow-xl shadow-rose-200/50 ' 
                : 'bg-rose-50 text-rose-600 hover:bg-rose-100 hover:shadow-md'
            }`}
          >
            <svg 
              className={`w-5 h-5 ${showFavouritesOnly ? 'fill-current' : 'fill-current opacity-70'}`} 
              viewBox="0 0 20 20"
            >
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <span>
              {showFavouritesOnly 
                ? 'Viewing Favourites' 
                : `Favourites (${favourites.length})`
              }
            </span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SearchBar 
          value={searchQuery} 
          onChange={handleSearchChange} 
        />

        {/* Global Error Handle */}
        {error && !showFavouritesOnly && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 mx-4 sm:mx-0 rounded-r-lg">
            <div className="flex items-center">
              <div className="flex-shrink-0 text-red-500">
                <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-red-700 font-medium">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}
        
        {/* Dynamic Display */}
        {loading && !showFavouritesOnly ? (
          <Loader />
        ) : (
          !error && (
            <Gallery 
              photos={filteredPhotos} 
              favourites={favourites} 
              onToggleFavourite={handleToggleFavourite} 
            />
          )
        )}
      </main>
    </div>
  );
}

export default App;
