
export interface Movie {
    imdbID: string;
    Title: string;
    Year: string;
    Poster: string;
}

export interface CardProps {
    data: any
 }

export interface SidebarProps {
    open: boolean;
    toggleDrawer: () => void;
}

export interface MovieDash {
    Title: string;
    Year: string;
    imdbID: string;
    Released?: string;
    Genre?: string;
    Poster: string;
    Actors?: string;
    Plot?: string;
    Director?: string;
  }