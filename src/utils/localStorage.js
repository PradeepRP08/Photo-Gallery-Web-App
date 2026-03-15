const STORAGE_KEY = 'photo_gallery_favourites';

export const getFavourites = () => {
  try {
    const item = localStorage.getItem(STORAGE_KEY);
    if (item) {
      return JSON.parse(item);
    }
  } catch (error) {
    console.error('Error reading from localStorage', error);
  }
  return [];
};

export const saveFavourites = (favourites) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favourites));
  } catch (error) {
    console.error('Error saving to localStorage', error);
  }
};
