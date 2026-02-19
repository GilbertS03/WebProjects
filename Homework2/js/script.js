let movies = [];
const PORT = 3000;
const BASEURL = `http://localhost:${PORT}/movies`;

async function getDataFromJSON(){
    const PORT = 3000;
    const BASEURL = `http://localhost:${PORT}/movies`;

    //this will attempt a fetch from the database to get all the data
    try{
        const response = await fetch(BASEURL)
        console.log('Response Status: ', response.status)
        console.log('Response: ', response.ok)

        if( !response.ok ){
            throw new Error(`HTTP Error Status ${(await response).status}`)
        }

        movies = await response.json();

        localStorage.setItem('movies', JSON.stringify(movies));

        document.getElementById('movieYearError').innerHTML = `Movie Year must be between 1880 and ` + new Date().getFullYear();
        populateTable();
        //Whenever the clear filter button is clicked, it will get rid of the data and redraw it
        document.getElementById('dropdown').value = '';
        populateDropdown();
    }

    catch (err){
        console.error('Error getting data ->' ,  err);
        console.log(err)
    }
}

function populateDropdown(){
    const uniqueDirectors = [];
    //This gets the unique instances of directors to put into the dropdown to ensure no duplicates
     movies.forEach(movie => {
         if(!uniqueDirectors.includes(movie.director))
             uniqueDirectors.push(movie.director);
    })

    let dropdown = document.getElementById('dropdown');
     dropdown.innerHTML = `<option selected>Show all directors</option>`;
     uniqueDirectors.forEach(director => {
         dropdown.innerHTML += `<option value="${director}"> ${director}</option>`;
     })
}

function filterDirectors() {
    let director = document.getElementById('dropdown').value;
    let uniqueMovies = [];
    //This will make sure all the movies are unique and that the movie is by the specific director
    movies.forEach(movie => {
        if(!uniqueMovies.includes(movie) && movie.director === director)
            uniqueMovies.push(movie);
    })
    //This redraws the table
    let tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = ``;
    uniqueMovies.forEach(movie => {
        let name = movie.title;
        let director = movie.director;
        let year = movie.year;
        let boxOffice = movie.boxOffice;
        let leadActor = movie.actors[0].name;
        let id = movie.id;
        tableBody.innerHTML += `
            <tr> 
                <td><b>${name}</b></td>
                <td>${director}</td>
                <td>${year}</td>
                <td>${boxOffice}</td>
                <td>${leadActor}</td>
                <td>
                <a href="movieDetails.html?id=${id}" class="btn btn-primary">View Details</a>
                <button onclick="deleteMovie('${movie.id}')" class="btn btn-danger">Delete</button>
                </td>
            </tr>    
        `
    })

}

function populateTable(){
    //This populates the table from all the data from the server
    let tableBody = document.getElementById('tableBody');
    tableBody.innerHTML = ``;
    movies.forEach(movie => {
        let name = movie.title;
        let director = movie.director;
        let year = movie.year;
        let boxOffice = movie.boxOffice;
        let leadActor = movie.actors[0].name;
        let id = movie.id;
        tableBody.innerHTML += `
            <tr> 
                <td><b>${name}</b></td>
                <td>${director}</td>
                <td>${year}</td>
                <td>${boxOffice}</td>
                <td>${leadActor}</td>
                <td>
                <a href="movieDetails.html?id=${id}" class="btn btn-primary">View Details</a>
                <button onclick="deleteMovie('${movie.id}')" class="btn btn-danger">Delete</button>
                </td>
            </tr>    
        `
    })
}

async function deleteMovie( movieID ){
    //This asks for confirmation of deleting the table
    if(!confirm('Are you sure you want to delete this movie?')){
        return;
    }
    //This attempts to connect to the database and delete the item by the id
    try {
        const DELETE_URL = `${BASEURL}/${movieID}`
        const response = await fetch( DELETE_URL, {
            method: 'DELETE'
        });

        if (!response.ok){
            throw new Error(`HTTP error! Status: ${response.status}`)
        }
    }
    catch(error){
        console.error("Error deleting this movie: ", error)
    }
    //This is to redraw the page because the movie is not in the database anymore so it won't be drawn
    getDataFromJSON();
}

function submitAnswers(){
    //These are the constraints of the fields
    const MIN_CHARS = 3;
    const MIN_CHARS_DESC = 10;
    const MIN_YEAR = 1880;
    const CURRENT_YEAR = new Date().getFullYear();
    const MIN_BUDGET = 1;
    const MAX_BUDGET = 1000;
    let errors = 0;

    //This gets all of the doms we need
    const titleField = document.getElementById('movieTitle');
    const descField = document.getElementById('movieDesc');
    const yearField = document.getElementById('movieYear');
    const directorField = document.getElementById('movieDirector');
    const budgetField = document.getElementById('movieBudget');
    const boxOfficeField = document.getElementById('movieBoxOffice');
    const leadActorFirstField = document.getElementById('leadActorFirst');
    const leadActorLastField = document.getElementById('leadActorLast');
    const leadActorRoleField = document.getElementById('movieLeadActorRole');

    //This will check if the name is valid by seeing if the length is more than three
    const name = checkActorName(leadActorFirstField, leadActorLastField, MIN_CHARS);

    const movie = {};
    //This will make sure if the name is bad then it will add to the errors and display a message, if not then set it into the json object
    if(!name){
        errors++;
        document.getElementById('movieLeadActorError').style.display = 'block';
    }
    else{
        movie['actors'] = [{'name' : name}];
        document.getElementById('movieLeadActorError').style.display = 'none';
    }

    //This is simply to make it easier to access the data required for constraints and the keys of the json object
    const fields = [
        {field : titleField, minChars : MIN_CHARS, errorField : document.getElementById('movieTitleError'), key: 'title'},
        {field : descField, minChars : MIN_CHARS_DESC, errorField : document.getElementById('movieDescError'), key: 'description'},
        {field : yearField, min : MIN_YEAR, max : CURRENT_YEAR, errorField : document.getElementById('movieYearError'), key: 'year'},
        {field : directorField, minChars : MIN_CHARS, errorField : document.getElementById('movieDirectorError'), key: 'director'},
        {field : budgetField, min: MIN_BUDGET, max : MAX_BUDGET, errorField : document.getElementById('movieBudgetError'), key: 'budget'},
        {field : boxOfficeField, min: MIN_BUDGET, max : MAX_BUDGET, errorField : document.getElementById('movieBoxOfficeError'), key: 'boxOffice'},
        {field : leadActorRoleField, minChars : MIN_CHARS, errorField : document.getElementById('movieLeadActorRoleError'), key: 'actors'}
    ];

    //Goes through every item, and it will get the answer from the box in the html by using deconstruction
    fields.forEach(( { field, minChars, min, max, errorField, key} ) => {
        const errorBoolAndValue = checkField(field, minChars, min, max);
        //This means there is an error, and it will display a message and up the counter
        if(!errorBoolAndValue[0]){
            errorField.style.display = 'block';
            errors++;
        }
        //This means there is no error, and it will append the item to the movies object
        else if(errorBoolAndValue[0]){
            errorField.style.display = 'none';
            if(key !== 'actors'){
                movie[key] = errorBoolAndValue[1];
            }
            else{
                movie[key] = [{'name' : name, role : errorBoolAndValue[1]}]
            }
        }
    });

    //If there is more than one error, then it will return an empty movie
    if(errors !== 0){
        sendData(null);
    }
    //If there is no errors, it will return the movie object literal to put into the json server
    else{
        sendData(movie);
    }
}

async function sendData(movie){
    //This will see if the movie is bad then it won't do anything
    if(movie == null){
        console.error('Movie has incorrect data')
        document.getElementById('successContainer').style.display = 'none';
    }

    //Sends a request to the server to add to it
    try{
        const response = await fetch(BASEURL, {
            method: 'POST',
            headers: {
                'Content-Type' : 'application/json'
            },
            body: JSON.stringify(movie)
        });

        if(!response.ok){
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        await getDataFromJSON();
        document.getElementById('successContainer').style.display = 'block';
    }
    catch(error){
        console.error('Error adding movie')
    }

}

//This will take every field from the form and make them empty
function clearFields(){
    const titleField = document.getElementById('movieTitle').value = '';
    const descField = document.getElementById('movieDesc').value = '';
    const yearField = document.getElementById('movieYear').value = '';
    const directorField = document.getElementById('movieDirector').value = '';
    const budgetField = document.getElementById('movieBudget').value = '';
    const boxOfficeField = document.getElementById('movieBoxOffice').value = '';
    const leadActorFirstField = document.getElementById('leadActorFirst').value = '';
    const leadActorLastField = document.getElementById('leadActorLast').value = '';
    const leadActorRoleField = document.getElementById('movieLeadActorRole').value = '';
}

function checkActorName(firstNameField, lastNameField, minLength){
    //This checks to see if the names exist or not from pulling the values
    const firstName = firstNameField.value;
    const lastName = lastNameField.value;
    if(!firstName || !lastName){
        return false;
    }
    else{
        //This checks to see the length of the name
        const fullName = firstName + " " + lastName;
        if(fullName.length < minLength)
            return false;
        else
            return firstNameField.value + " " + lastNameField.value;
    }
}

function checkField(fieldObj, minNumChars, min, max) {
    //This sees if there is anything inside the value parameter
    const value = fieldObj.value.trim();
    if (!value) {
        //This returns an array where the first item will always be a boolean
        return [false];
    }

    //This checks if the value is Not a number
    const isNumeric = !isNaN(value);

    //If this is numeric, then it will check to see what kind of number, a money number or a year number
    if(isNumeric && (min !== undefined || max !== undefined)){
        let num;
        //If the max constraint given is the current year, then it is a year number which should be an int, else it should be a float
        if(max === new Date().getFullYear()){
            num = parseInt(value);
        }
        else{
            num = parseInt(value);
        }
        //This checks to see if the min and max are defined since we are using deconstruction and not all the elements will be given a value
        if(min !== undefined && num < min){
            return [false];
        }
        if(max !== undefined && num > max){
            return [false];
        }

        //This sees if the number is less than 1000 because if it is, then it can't be a year and we can add M to the end to represent million
        if(num <= 1000){
            const stringNum = num.toString() + 'M'
            return [true, stringNum]
        }
        //This returns the boolean and then the value in the second item of the array
        else{
            return[true, num];
        }
    }
    //This checks that since it's a string and not a number, it will do the check for the chars
    if(minNumChars !== undefined && value.length < minNumChars){
        return [false];
    }
    return [true, value];
}

//This will load in all the data from the server as soon as the page is loaded
document.addEventListener('DOMContentLoaded', () => {
    getDataFromJSON();
});