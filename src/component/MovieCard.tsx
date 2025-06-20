import React from "react";
import type { Movie } from "../types/movieType";
import { Link } from "react-router-dom";

const MovieCard = ({ movie }: { movie: Movie }) => {
  return (
    <Link to={`/movie/${movie.mal_id}`} style={{ textDecoration: "none", color: "white" }}>
      <div className="movie-card">
        <img src={movie.images.jpg.image_url} alt={movie.title} />
        <p>{movie.title}</p>
      </div>
    </Link>
  );
};

export default MovieCard;
