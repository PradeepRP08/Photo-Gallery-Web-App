import React, { memo, useMemo } from 'react';
import PhotoCard from './PhotoCard';

const Gallery = ({ photos, favourites, onToggleFavourite }) => {
  // Empty state handler
  if (!photos || photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4 bg-white rounded-3xl border border-gray-100 shadow-sm transition-all">
        <div className="bg-gray-50 p-4 rounded-full mb-4">
          <svg className="w-10 h-10 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
        </div>
        <p className="text-gray-600 text-lg font-medium text-center">No photos match your current criteria.</p>
        <p className="text-gray-400 mt-2 text-sm text-center">Try adjusting your search author name.</p>
      </div>
    );
  }

  // Create a fast lookup Set for favourites
  const favouriteIds = useMemo(() => {
    return new Set(favourites.map(fav => fav.id));
  }, [favourites]);

  // Active Grid
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 px-4 sm:px-0 pb-16">
      {photos.map((photo) => {
        // Evaluate if this specific photo is favourited using O(1) Set lookup
        const isFavourite = favouriteIds.has(photo.id);
        
        return (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFavourite={isFavourite}
            onToggleFavourite={onToggleFavourite}
          />
        );
      })}
    </div>
  );
};

// Memoize the Gallery container itself
export default memo(Gallery);
