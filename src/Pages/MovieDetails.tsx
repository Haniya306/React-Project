import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMovieById } from "../utils/api";
import type { Movie } from "../types/movieType";
import "./Home.css";

const MovieDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<Movie | null>(null);

  useEffect(() => {
    if (id) {
      fetchMovieById(id).then(setMovie);
    }
  }, [id]);

  const Navbar = () => (
    <header className="navbar">
      <div className="nav-left">
        <span onClick={() => navigate("/")}>Home</span>
        <span>Movie</span>
        <span>TV Show</span>
        <span>Blog</span>
      </div>
      <div className="nav-center">
        <input disabled placeholder="Search" />
        <button>SEARCH</button>
      </div>
      <div className="nav-right">
        <span>Account</span>
        
      </div>
    </header>
  );

  if (!movie) return <div>Loading...</div>;

  const handleAddToWatchLater = () => {
    const stored = localStorage.getItem("watchLater");
    const ids = stored ? JSON.parse(stored) : [];
    if (!ids.includes(movie.mal_id)) {
      ids.push(movie.mal_id);
      localStorage.setItem("watchLater", JSON.stringify(ids));
      alert("Added to Watch Later!");
    } else {
      alert("Already in Watch Later!");
    }
  };

  return (
    <div className="home-container">
      <Navbar />
      <div style={{ padding: "40px" }}>
        <h1>{movie.title}</h1>
        <img
          src={movie.images.jpg.large_image_url}
          alt={movie.title}
          style={{ width: "300px", borderRadius: "10px" }}
        />
        <p style={{ marginTop: "20px" }}>{movie.synopsis}</p>

        {movie.trailer?.youtube_id && (
          <a
            href={`https://www.youtube.com/watch?v=${movie.trailer.youtube_id}`}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-block",
              marginTop: "20px",
              marginBottom: "15px",
              color: "#1da1f2",
              fontWeight: "bold",
              textDecoration: "underline"
            }}
          >
            ▶️ Watch Trailer on YouTube
          </a>
        )}

        <br />

        <button
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            background: "#e50914",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            marginRight: "10px"
          }}
          onClick={handleAddToWatchLater}
        >
          ➕ Add to Watch Later
        </button>

        <button
          style={{
            marginTop: "10px",
            padding: "10px 20px",
            background: "#444",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
          onClick={() => navigate(-1)}
        >
          ⬅️ Go Back to Prev Page
        </button>
      </div>
    </div>
  );
};

export default MovieDetails;
