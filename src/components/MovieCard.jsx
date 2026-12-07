import { Link } from "react-router-dom";
import fallbackPoster from "../assets/Designer.png";

function MovieCard({ movie }) {
  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : fallbackPoster;

  return (
    <Link to={`/movie/${movie.imdbID}`}>
      <div className="movie-card">
        <img
          className="movie-card__img"
          src={poster}
          alt={movie.Title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackPoster;
          }}
        />

        <h2 className="movie-card__title">{movie.Title}</h2>
        <p className="movie-card__year">{movie.Year}</p>
      </div>
    </Link>
  );
}

export default MovieCard;