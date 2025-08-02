export interface User {
  id: string;
  email: string;
  username: string;
  preferences: string[];
  favoriteGenres: string[];
  ratings: { [movieId: string]: number };
}

export interface Movie {
  id: string;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  description: string;
  director: string;
  cast: string[];
  duration: number;
  poster: string;
  trailer?: string;
  userRating?: number;
}

export interface Review {
  id: string;
  movieId: string;
  userId: string;
  username: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface Recommendation {
  movie: Movie;
  score: number;
  reason: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export interface MovieFilters {
  genre?: string;
  year?: number;
  rating?: number;
  searchQuery?: string;
}