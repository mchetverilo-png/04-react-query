import type { Movie } from "../../types/movie";
import styles from "./MovieGrid.module.css";

interface MovieGridProps {
  movies: Movie[];
  onSelect: (movie: Movie) => void;
}

const POSTER_URL = "https://image.tmdb.org/t/p/w500";
const FALLBACK_IMAGE = "/no-image.svg";

const getPosterSrc = (posterPath: string | null): string =>
  posterPath ? `${POSTER_URL}${posterPath}` : FALLBACK_IMAGE;

function MovieGrid({ movies, onSelect }: MovieGridProps) {
  return (
    <ul className={styles.grid}>
      {movies.map((movie) => {
        const handleCardClick = (): void => onSelect(movie);

        return (
          <li key={movie.id}>
            <div className={styles.card} onClick={handleCardClick}>
              <img
                className={styles.image}
                src={getPosterSrc(movie.poster_path)}
                alt={movie.title}
                loading="lazy"
              />
              <h2 className={styles.title}>{movie.title}</h2>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default MovieGrid;
