import axios from "axios";

const BASE_URL = "https://api.rawg.io/api";
const API_KEY = "507b8d956272471a8c1b027cb43aad17";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
});

// wrapper GET
export async function rawgGet(path, params = {}) {
  const merged = { key: API_KEY, ...params };
  const res = await api.get(path, { params: merged });
  return res.data;
}

// fetch list games
export async function fetchGames({ page = 1, page_size = 20, search = "", genre, platforms, ordering } = {}) {
  const params = { page, page_size };
  if (search && search.trim()) {
    params.search = search.trim();
  }
  if (genre && genre.trim()) {
    params.genres = genre.trim();
  }
  if (platforms && platforms.trim()) {
    params.platforms = platforms.trim();
  }
  if (ordering) {
    params.ordering = ordering;
  }
  return rawgGet("/games", params);
}

// fetch detail game by id
export async function fetchGameDetail(id) {
  return rawgGet(`/games/${id}`);
}

// fetch screenshots
export async function fetchGameScreenshots(id) {
  return rawgGet(`/games/${id}/screenshots`);
}

// fetch genres
export async function fetchGenres() {
  return rawgGet("/genres");
}

// fetch platforms
export async function fetchPlatforms() {
  return rawgGet("/platforms");
}
