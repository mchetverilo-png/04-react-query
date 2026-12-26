import { useEffect } from "react";
import type { MouseEvent } from "react";
import { createPortal } from "react-dom";
import type { Movie } from "../../types/movie";
import styles from "./MovieModal.module.css";

interface MovieModalProps {
  movie: Movie;
  onClose: () => void;
}

const BACKDROP_URL = "https://image.tmdb.org/t/p/original";
const FALLBACK_IMAGE = "/no-image.svg";

const modalRoot = document.getElementById("modal-root") as HTMLElement;

function MovieModal({ movie, onClose }: MovieModalProps) {
  useEffect(() => {
    const onEscapePress = (event: KeyboardEvent): void => {
      if (event.code === "Escape") {
        onClose();
      }
    };

    const initialOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onEscapePress);

    return () => {
      window.removeEventListener("keydown", onEscapePress);
      document.body.style.overflow = initialOverflow;
    };
  }, [onClose]);

  const onBackdropClick = (event: MouseEvent<HTMLDivElement>): void => {
    if (event.currentTarget === event.target) {
      onClose();
    }
  };

  const { title, overview, release_date, vote_average, backdrop_path } = movie;

  return createPortal(
    <div
      className={styles.backdrop}
      role="dialog"
      aria-modal="true"
      onClick={onBackdropClick}
    >
      <div className={styles.modal}>
        <button
          type="button"
          className={styles.closeButton}
          aria-label="Close modal"
          onClick={onClose}
        >
          &times;
        </button>
        <img
          src={
            backdrop_path ? `${BACKDROP_URL}${backdrop_path}` : FALLBACK_IMAGE
          }
          alt={title}
          className={styles.image}
        />
        <div className={styles.content}>
          <h2>{title}</h2>
          <p>{overview}</p>
          <p>
            <strong>Release Date:</strong> {release_date}
          </p>
          <p>
            <strong>Rating:</strong> {vote_average}/10
          </p>
        </div>
      </div>
    </div>,
    modalRoot,
  );
}

export default MovieModal;
