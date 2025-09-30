import { GIPHY_API_KEY } from "./config.js";

const BASE_URL = "https://api.giphy.com/v1/gifs";
const UPLOAD_URL = "https://upload.giphy.com/v1/gifs";

async function fetchJson(url, options = {}) {
  const response = await fetch(url, options);
  if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
  return await response.json();
}

export async function searchGifs(query, limit = 25) {
  const url = `${BASE_URL}/search?api_key=${GIPHY_API_KEY}&q=${encodeURIComponent(query)}&limit=${limit}`;
  return (await fetchJson(url)).data;
}

export async function getTrending(limit = 25) {
  const url = `${BASE_URL}/trending?api_key=${GIPHY_API_KEY}&limit=${limit}`;
  return (await fetchJson(url)).data;
}

export async function getRandom() {
  const url = `${BASE_URL}/random?api_key=${GIPHY_API_KEY}`;
  return (await fetchJson(url)).data;
}

export async function uploadGif(file) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", GIPHY_API_KEY);

  return (await fetchJson(UPLOAD_URL, { method: "POST", body: formData })).data;
}