import { useState, useEffect } from 'react';

const useFetchPhotos = (limit = 30) => {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(`https://picsum.photos/v2/list?limit=${limit}`);
        
        if (!response.ok) {
          throw new Error('Failed to fetch photos from the server');
        }
        
        const data = await response.json();
        setPhotos(data);
      } catch (err) {
        setError(err.message || 'An unexpected error occurred while fetching photos');
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, [limit]); // Re-fetch if limit changes

  return { photos, loading, error };
};

export default useFetchPhotos;
