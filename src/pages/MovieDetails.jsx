import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import fallbackPoster from "../assets/Designer.png";
import MovieDetailsSkeleton from "../components/MovieDetailsSkeleton";

function MovieDetails() {
  const { imdbID } = useParams();
  const navigate = useNavigate();

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMovieDetails() {
      setLoading(true);

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=7121848d&i=${imdbID}`
        );

        const data = await response.json();
        setMovie(data);
      } catch (error) {
        console.error("Error fetching movie details:", error);
        setMovie(null);
      } finally {
        setLoading(false);
      }
    }

    fetchMovieDetails();
  }, [imdbID]);

  if (loading) {
    return <MovieDetailsSkeleton />;
  }

  if (!movie || movie.Response === "False") {
    return <p>Movie details not found.</p>;
  }

  const poster =
    movie.Poster && movie.Poster !== "N/A"
      ? movie.Poster
      : fallbackPoster;

  return (
    <main className="movie-details">
      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <div className="movie-details__container">
        <img
          className="movie-details__img"
          src={poster}
          alt={movie.Title}
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = fallbackPoster;
          }}
        />

        <div className="movie-details__info">
          <h1>{movie.Title}</h1>

          <p>
            <strong>Year:</strong> {movie.Year}
          </p>

          <p>
            <strong>Rated:</strong> {movie.Rated}
          </p>

          <p>
            <strong>Runtime:</strong> {movie.Runtime}
          </p>

          <p>
            <strong>Genre:</strong> {movie.Genre}
          </p>

          <p>
            <strong>Director:</strong> {movie.Director}
          </p>

          <p>
            <strong>Actors:</strong> {movie.Actors}
          </p>

          <p>
            <strong>Plot:</strong> {movie.Plot}
          </p>

          <p>
            <strong>IMDb Rating:</strong> {movie.imdbRating}
          </p>

          <p>
            <strong>Awards:</strong> {movie.Awards}
          </p>
        </div>
      </div>
    </main>
  );
}

export default MovieDetails;