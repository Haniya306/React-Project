export const fetchMovies = async (page = 1, limit = 100) => {
  const res = await fetch(`https://api.jikan.moe/v4/anime?type=movie&page=${page}&limit=${limit}`);
  const data = await res.json();
  return data.data;
};

export const fetchMovieById = async (id: string) => {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`);
  const data = await res.json();
  return data.data;
};