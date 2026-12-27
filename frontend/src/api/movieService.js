import api from "./axiosInstance";

export const searchMovies = (query, signal) => {
  return api.get("/movies/search", {
    params: { query },
    signal, // AbortController için gerekli
  });
};
