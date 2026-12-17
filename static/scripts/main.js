const igdbID = "";
const igdbKey = "vwtfkoxc8mcw2hep44k2xlpj2sbx5w";

const tmdbKey = "6ff2b9bb00027dd720e295a412ecf867";
const tmdbURL = "https://api.themoviedb.org/3/";
const tmdbImgURL = "https://image.tmdb.org/t/p/w500";

const movie_grid = document.getElementById("movie-grid");

fetch(`${tmdbURL}trending/all/day?api_key=${tmdbKey}`)
    .then(response => response.json())
    .then(data => {
        data.results.forEach(movie => {
           movie_grid.innerHTML += `
                <div class="movie-card">
                    <img class="movie-poster" src="${tmdbImgURL}/${movie.poster_path}"
                    alt="${movie.title || movie.name}">
                    <div class="movie-title">
                        ${movie.title || movie.name}
                    </div>
                </div>`;
        });
    });
