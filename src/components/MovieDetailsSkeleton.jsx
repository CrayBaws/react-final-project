function MovieDetailsSkeleton() {
  return (
    <main className="movie-details">
      <div className="movie-details__back">← Back</div>

      <div className="movie-details__container">
        <div className="movie-details-skeleton__poster"></div>

        <div className="movie-details__info">
          <div className="movie-details-skeleton__title"></div>

          {Array.from({ length: 6 }).map((_, index) => (
            <div
              className="movie-details-skeleton__section"
              key={index}
            >
              <div className="movie-details-skeleton__label"></div>
              <div className="movie-details-skeleton__line"></div>
              <div className="movie-details-skeleton__line movie-details-skeleton__line--short"></div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}

export default MovieDetailsSkeleton;