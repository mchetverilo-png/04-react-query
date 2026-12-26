import axios from "axios";
import type { MoviesResponse } from "../types/movie";

const tmdbApi = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
  },
});

export async function fetchMovies(
  searchQuery: string,
  page: number = 1,
): Promise<MoviesResponse> {
  const { data } = await tmdbApi.get<MoviesResponse>("/search/movie", {
    params: {
      query: searchQuery,
      page,
      include_adult: false,
      language: "en-US",
    },
  });

  return data;
}
