function getIdFromURL(){
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}

function loadStock() {
    let movieId = getIdFromURL();
    let movies = JSON.parse(localStorage.getItem('movies'));
    let theMovie = movies.find(movie => movie.id === movieId);

    let movieInformation = createMovieInfoElements(theMovie);

    let jumbotronBody = document.getElementById('jumbotronMovie');

    jumbotronBody.innerHTML += movieInformation[0];

    let cardsDiv = document.getElementById('movieInfoContainer');
    cardsDiv.innerHTML += movieInformation[1];

    let castAndActors = document.getElementById('castContainer');
    castAndActors.innerHTML += movieInformation[2];
}

function createMovieInfoElements( movie ){
    let movieElements = [];
    let jumboTron = `
        <h2>${movie.title}</h2>
        <p><u>Released</u>: ${movie.year}</p>
        <p>${movie.description}</p>
    `;
    movieElements.push(jumboTron);

    let movieInfo =  `
            <p class="card-text"><b>Director: </b> ${movie.title}</p>
            <p class="card-text"><b>Budget: </b> $${movie.budget}</p>
            <p><b>Box Office: </b> $${movie.boxOffice}</p>
            `;

    movieElements.push(movieInfo);

    let actors = ``;

    for(let i = 0; i < movie.actors.length; i++) {
        actors += `<div class="card p-2 actorCard"> <strong>${movie.actors[i].name}</strong> <div class="text-muted">${movie.actors[i].role}</div></div>`
    }

    movieElements.push(actors);

    return movieElements;
}

loadStock();