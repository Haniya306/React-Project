import React, { useEffect, useState } from "react";
import type { Movie } from "../types/movieType";
import { fetchMovies } from "../utils/api";
import MovieCard from "../component/MovieCard";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [watchLater, setWatchLater] = useState<Movie[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMovies(1, 25).then(setMovies);
    const stored = localStorage.getItem("watchLater");
    if (stored) {
      const ids = JSON.parse(stored);
      Promise.all(
        ids.map((id: number) =>
          fetch(`https://api.jikan.moe/v4/anime/${id}`)
            .then(res => res.json())
            .then(data => data.data)
        )
      ).then(setWatchLater);
    }
  }, []);

  const filtered = movies.filter((m) =>
    m.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const Navbar = () => (
    <header className="navbar">
      <div className="nav-left">
        <span onClick={() => navigate("/")}>Home</span>
        <span>Movie</span>
        <span>TV Show</span>
        <span>Blog</span>
      </div>
      <div className="nav-center">
        <input
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button>SEARCH</button>
      </div>
      <div className="nav-right">
        <span>Account</span>
        <img src="https://i.pravatar.cc/30" alt="profile" />
      </div>
    </header>
  );

  return (
    <div className="home-container">
      <Navbar />

      <section className="section">
        <h3> Movies </h3>
        <div className="movie-grid">
          {filtered.map((movie) => (
            <MovieCard key={movie.mal_id} movie={movie} />
          ))}
        </div>
      </section>

      {watchLater.length > 0 && (
        <section className="section">
          <h3>❤️ Watch Later</h3>
          <div className="movie-grid">
            {watchLater.map((movie) => (
              <MovieCard key={movie.mal_id} movie={movie} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Home;