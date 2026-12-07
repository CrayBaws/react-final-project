import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";
import SkeletonCard from "../components/SkeletonCard";

function Home({ searchQuery }) {
  const [movies, setMovies] = useState([]);
  const [sortOption, setSortOption] = useState("default");
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    async function fetchMovies() {
      setLoading(true);

      try {
        const response = await fetch(
          `https://www.omdbapi.com/?apikey=7121848d&s=${encodeURIComponent(
            searchQuery
          )}&page=${currentPage}`
        );

        const data = await response.json();

        if (data.Search) {
          setMovies(data.Search);
        } else {
          setMovies([]);
        }
      } catch (error) {
        console.error("Error fetching movies:", error);
        setMovies([]);
      } finally {
        setLoading(false);
      }
    }

    fetchMovies();
  }, [searchQuery, currentPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const sortedMovies = [...movies];

  switch (sortOption) {
    case "a-z":
      sortedMovies.sort((a, b) => a.Title.localeCompare(b.Title));
      break;

    case "z-a":
      sortedMovies.sort((a, b) => b.Title.localeCompare(a.Title));
      break;

    case "newest":
      sortedMovies.sort((a, b) => Number(b.Year) - Number(a.Year));
      break;

    case "oldest":
      sortedMovies.sort((a, b) => Number(a.Year) - Number(b.Year));
      break;

    default:
      break;
  }

  function handlePreviousPage() {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  }

  function handleNextPage() {
    setCurrentPage(currentPage + 1);
  }

  return (
    <main className="main">
      <div className="controls">
        <p className="resultsInfo">
          <span>Showing:</span> {searchQuery}
        </p>

        <div>
          <label htmlFor="sortSelect">Sort:</label>

          <select
            id="sortSelect"
            value={sortOption}
            onChange={(event) => setSortOption(event.target.value)}
          >
            <option value="default">Default</option>
            <option value="a-z">A - Z</option>
            <option value="z-a">Z - A</option>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </select>
        </div>
      </div>

      {loading ? (
        <div className="movies-grid">
          {Array.from({ length: 10 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : sortedMovies.length === 0 ? (
        <p>No movies found.</p>
      ) : (
        <>
          <div className="movies-grid">
            {sortedMovies.map((movie) => (
              <MovieCard key={movie.imdbID} movie={movie} />
            ))}
          </div>

          <div className="pagination">
            <button
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
            >
              Previous
            </button>

            <button onClick={handleNextPage}>
              Next
            </button>
          </div>
        </>
      )}
    </main>
  );
}

export default Home;