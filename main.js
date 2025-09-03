const searchBtn = document.getElementById("searchBtn");
const movieInput = document.getElementById("movieInput");
const movieContainer = document.getElementById("movieContainer");

// Updated OMDb API key
const API_KEY = "4195aaa9"; //OMDb API Key

async function fetchMovies(query) {
  try {
    const res = await fetch(`https://www.omdbapi.com/?s=${encodeURIComponent(query)}&apikey=${API_KEY}`);
    const data = await res.json();

    movieContainer.innerHTML = "";

    if (data.Response === "True") {
      data.Search.forEach(movie => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
          <img src="${movie.Poster !== "N/A" ? movie.Poster : "https://via.placeholder.com/300x450"}" alt="${movie.Title}">
          <h2>${movie.Title}</h2>
          <p>Year: ${movie.Year}</p>
          <p>Type: ${movie.Type}</p>
        `;

        movieContainer.appendChild(movieCard);
      });
    } else {
      movieContainer.innerHTML = `<p>${data.Error}</p>`;
    }
  } catch (error) {
    movieContainer.innerHTML = `<p>Error fetching movies. Try again later.</p>`;
    console.error(error);
  }
}

searchBtn.addEventListener("click", () => {
  const query = movieInput.value.trim();
  if (query) {
    fetchMovies(query);
  }
});

movieInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});
