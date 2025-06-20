import React, { useEffect, useState } from "react";
import type { Movie } from "../types/movieType";
import MovieCard from "../component/MovieCard";
import "../pages/Home.css"; // ✅ Reuse Home styles

const WatchLater = () => {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("watchLater");
    if (!saved) return;

    const ids: number[] = JSON.parse(saved);

    Promise.all(
      ids.map((id) =>
        fetch(`https://api.jikan.moe/v4/anime/${id}`)
          .then((res) => res.json())
          .then((data) => data.data)
      )
    ).then((allMovies) => setMovies(allMovies));
  }, []);

  return (
    <div className="home-container">
      {/* ✅ Sidebar copied from Home */}
      <aside className="sidebar">
        <div className="icon">🏠︎</div>
        <div className="icon">🔍︎</div>
        <div className="icon">👤</div>
      </aside>

      {/* ✅ Main content area */}
      <main className="main-content">
        <h2>Watch Later</h2>
        {movies.length === 0 ? (
          <p>No movies added.</p>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
              gap: "20px",
              marginTop: "20px"
            }}
          >
            {movies.map((movie) => (
              <MovieCard key={movie.mal_id} movie={movie} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default WatchLater;
