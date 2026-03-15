const favouriteReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const isAlreadyFavourite = state.some((p) => p.id === action.payload.id);
      
      if (isAlreadyFavourite) {
        // Remove from list
        return state.filter((p) => p.id !== action.payload.id);
      }
      
      // Add to list
      return [...state, action.payload];
    }
    default:
      return state;
  }
};

export default favouriteReducer;
