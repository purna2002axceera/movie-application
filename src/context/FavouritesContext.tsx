import React, { createContext, useReducer, useEffect } from "react";
import type { Movie } from '../components/Interfaces'

type State = { favourites: Movie[] }
type Action = { type: "ADD_FAVORITE"; payload: Movie } | { type: "REMOVE_FAVORITE"; payload: string };

//If there is movies in loc storage then get them otherwise just empty arr
const initialState: State = { favourites:JSON.parse(localStorage.getItem("favorites") || "[]")}

const reducer = (state: State, action: Action): State => {
    switch (action.type) {
      case "ADD_FAVORITE":
        return { favourites: [...state.favourites, action.payload] };
      case "REMOVE_FAVORITE":
        return { favourites: state.favourites.filter((m) => m.imdbID !== action.payload) };
      default:
        return state;
    }
};

const FavoritesContext = createContext<{ state: State; dispatch: React.Dispatch<Action> }>({
    state: initialState,
    dispatch: () => null,
  });

export const FavoritesProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [state, dispatch] = useReducer(reducer, initialState);
  
useEffect(() => {
      localStorage.setItem("favorites", JSON.stringify(state.favourites));
 }, [state.favourites]);
  
    return (
      <FavoritesContext.Provider value={{ state, dispatch }}>
        {children}
      </FavoritesContext.Provider>
    );
  };

export default FavoritesContext;

  


  
  
