export const initialStore=()=>{
  return{
    message: null,
    favorites: [],
    todos: [
      {
        id: 1,
        title: "Make the bed",
        background: null,
      },
      {
        id: 2,
        title: "Do my homework",
        background: null,
      }
    ]
  }
}

export default function storeReducer(store, action = {}) {
  switch(action.type){
    case 'add_task':
      const { id,  color } = action.payload
      return {
        ...store,
        todos: store.todos.map((todo) => (todo.id === id ? { ...todo, background: color } : todo))
      };
    case 'add_favorite':
      const favorite = action.payload;
      // Check if already in favorites
      const isAlreadyFavorite = store.favorites.some(fav => fav.name === favorite.name && fav.type === favorite.type);
      if (isAlreadyFavorite) {
        return store; // Don't add duplicates
      }
      return {
        ...store,
        favorites: [...store.favorites, favorite]
      };
    case 'remove_favorite':
      const { name, type } = action.payload;
      return {
        ...store,
        favorites: store.favorites.filter(fav => !(fav.name === name && fav.type === type))
      };
    default:
      throw Error('Unknown action.');
  }    
}
