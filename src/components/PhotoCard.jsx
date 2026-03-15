import React, { memo, useCallback } from 'react';

const PhotoCard = ({ photo, isFavourite, onToggleFavourite }) => {
  
  // Handler isolated here to keep JSX clean
  const handleToggle = useCallback(() => {
    onToggleFavourite(photo);
  }, [photo, onToggleFavourite]);

  return (
    <div className="group bg-white rounded-xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col h-full transform hover:-translate-y-1">
      {/* Photo Container */}
      <div className="relative aspect-w-4 aspect-h-3 sm:aspect-w-3 sm:aspect-h-2 bg-gray-100 overflow-hidden">
        <img
          src={photo.download_url}
          alt={`Photograph by ${photo.author}`}
          loading="lazy"
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
        />
        {/* Simple gradient overlay for better text visibility if we ever put text over the image */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      {/* Info Container */}
      <div className="p-4 flex items-center justify-between flex-grow">
        <div className="min-w-0 pr-4">
          <h3 className="font-semibold text-gray-800 truncate group-hover:text-blue-600 transition-colors">
            {photo.author}
          </h3>
        </div>

        <button
          onClick={handleToggle}
          title={isFavourite ? "Remove from favourites" : "Add to favourites"}
          className={`flex-shrink-0 p-2 rounded-full focus:outline-none focus:ring-2 focus:ring-red-400 transition-colors ${
            isFavourite ? 'bg-red-50 hover:bg-red-100' : 'bg-gray-50 hover:bg-gray-200'
          }`}
        >
          <svg
            className={`w-5 h-5 transition-transform ${isFavourite ? 'text-red-500 fill-current scale-110 drop-shadow-sm' : 'text-gray-400 hover:text-red-400'}`}
            fill={isFavourite ? "currentColor" : "none"}
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={isFavourite ? "1.5" : "2"}
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
};

// Memoize to prevent re-render unless props change
export default memo(PhotoCard);
