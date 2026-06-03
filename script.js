const apiKey = "56ec0af2";

const movieInput = document.getElementById("movieInput");
const searchBtn = document.getElementById("searchBtn");
const movieResult = document.getElementById("movieResult");
const errorDiv = document.getElementById("error");
const loadingDiv = document.getElementById("loading");

searchBtn.addEventListener("click", searchMovie);

movieInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") {
    searchMovie();
  }
});

async function searchMovie() {

  const movie = movieInput.value.trim();

  if (!movie) {
    alert("Please enter a movie name");
    return;
  }

  loadingDiv.classList.remove("hidden");
  movieResult.classList.add("hidden");
  errorDiv.classList.add("hidden");

  try {

    const response = await fetch(
      `https://www.omdbapi.com/?t=${movie}&apikey=${apiKey}`
    );

    const data = await response.json();

    loadingDiv.classList.add("hidden");

    if (data.Response === "False") {
      errorDiv.classList.remove("hidden");
      return;
    }

    movieResult.innerHTML = `
    
      <div class="movie-card">

        <img src="${data.Poster}" alt="${data.Title}">

        <div class="movie-info">

          <h2>${data.Title}</h2>

          <div class="badges">
            <span>${data.Year}</span>
            <span>${data.Runtime}</span>
            <span>${data.Genre}</span>
          </div>

          <p>${data.Plot}</p>

          <br>

          <p><strong>🎬 Director:</strong> ${data.Director}</p>

          <p><strong>⭐ Cast:</strong> ${data.Actors}</p>

          <p><strong>🌎 Country:</strong> ${data.Country}</p>

          <p><strong>🗣 Language:</strong> ${data.Language}</p>

          <p><strong>🏆 Awards:</strong> ${data.Awards}</p>

          <div class="rating">
            IMDb ⭐ ${data.imdbRating}/10
          </div>

        </div>

      </div>

    `;

    movieResult.classList.remove("hidden");

  } catch (error) {

    loadingDiv.classList.add("hidden");
    errorDiv.classList.remove("hidden");

    console.error(error);
  }
}