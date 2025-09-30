export const GIPHY_API_KEY = "rOegLYd9fCIJlQ8EVbFtKMoZ9VejlXqn";
import "./css/style.css";
import { searchGifs, getTrending, getRandom, uploadGif } from "./giphy.js";
// import { GIPHY_API_KEY } from "./config.js";

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const trendingBtn = document.getElementById("trendingBtn");
const randomBtn = document.getElementById("randomBtn");
const uploadBtn = document.getElementById("uploadBtn");
const fileInput = document.getElementById("fileInput");
const message = document.getElementById("message");
const results = document.getElementById("results");

function showMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? "red" : "black";
}

function renderGifs(gifs) {
  results.innerHTML = "";
  if (!gifs || gifs.length === 0) {
    showMessage("No GIFs found.", true);
    return;
  }
  gifs.forEach(gif => {
    const url =
      (gif.images && gif.images.fixed_width && gif.images.fixed_width.url) ||
      gif.image_url;
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<img src="${url}" alt="gif">`;
    results.appendChild(card);
  });
}

searchBtn.addEventListener("click", async () => {
  try {
    showMessage("Searching...");
    const gifs = await searchGifs(searchInput.value);
    renderGifs(gifs);
    showMessage("");
  } catch (err) {
    showMessage("Error: " + err.message, true);
  }
});

trendingBtn.addEventListener("click", async () => {
  try {
    showMessage("Loading trending...");
    const gifs = await getTrending();
    renderGifs(gifs);
    showMessage("");
  } catch (err) {
    showMessage("Error: " + err.message, true);
  }
});

randomBtn.addEventListener("click", async () => {
  try {
    showMessage("Fetching random...");
    const gif = await getRandom();
    renderGifs([gif]);
    showMessage("");
  } catch (err) {
    showMessage("Error: " + err.message, true);
  }
});

uploadBtn.addEventListener("click", async () => {
  try {
    const file = fileInput.files[0];
    if (!file) {
      showMessage("Please choose a file.", true);
      return;
    }
    showMessage("Uploading...");
    const res = await uploadGif(file);
    showMessage("Uploaded! GIF ID: " + res.id);
  } catch (err) {
    showMessage("Upload error: " + err.message, true);
  }
});

// Load trending GIFs on start
(async () => {
  try {
    const gifs = await getTrending(12);
    renderGifs(gifs);
  } catch (err) {
    showMessage("Init error: " + err.message, true);
  }
})();