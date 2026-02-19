const API_KEY = "a273d86";

async function searchMovie() {
    const query = document.getElementById("searchInput").value.trim();
    if (!query) return alert("Enter movie name");

    const response = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
    );
    const data = await response.json();

    if (data.Response === "False") {
        document.getElementById("movies").innerHTML = `<p>${data.Error}</p>`;
        return;
    }

    displayMovies(data.Search);
}

function displayMovies(movies) {
    const container = document.getElementById("movies");
    container.innerHTML = "";

    movies.forEach(movie => {

        const poster = movie.Poster !== "N/A"
            ? movie.Poster
            : "https://via.placeholder.com/300x450?text=No+Image";

        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${poster}">
            <div class="movie-info">
                <h3>${movie.Title}</h3>
                <p>📅 ${movie.Year}</p>
            </div>
        `;

        card.addEventListener("click", () => showDetails(movie.imdbID));

        container.appendChild(card);
    });
}

async function showDetails(id) {

    const response = await fetch(
        `https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}&plot=full`
    );

    const movie = await response.json();

    document.getElementById("modalDetails").innerHTML = `
        <img src="${movie.Poster}">
        <h2>${movie.Title}</h2>
        <p><strong>⭐ IMDb Rating:</strong> ${movie.imdbRating}</p>
        <p><strong>📅 Year:</strong> ${movie.Year}</p>
        <p><strong>🎬 Director:</strong> ${movie.Director}</p>
        <p><strong>🎭 Actors:</strong> ${movie.Actors}</p>
        <p><strong>🏷 Genre:</strong> ${movie.Genre}</p>
        <p><strong>🌍 Language:</strong> ${movie.Language}</p>
        <p><strong>📝 Plot:</strong> ${movie.Plot}</p>
        <button class="favorite-btn" onclick="addFavorite('${movie.Title}')">
            ❤️ Add to Favorites
        </button>
    `;

    document.getElementById("movieModal").style.display = "block";
}

function closeModal() {
    document.getElementById("movieModal").style.display = "none";
}

function addFavorite(title) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    favorites.push(title);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    alert("Added to favorites!");
}
