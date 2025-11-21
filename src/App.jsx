import { useState, useEffect } from "react";
import Person from "./Person"; 
import ImagesFor from "./ImagesFor"; 

const API_KEY = "679c30a6c66339606d6bb5b413ccb55c"; 
const QUERY = "spielberg"; 

function App() {
  const [people, setPeople] = useState([]); // Store people list from TMDB
  const [selectedPerson, setSelectedPerson] = useState(null); // Track the selected person
  const [knownForMovies, setKnownForMovies] = useState([]); // Store known-for movies

  useEffect(() => {
    // Fetch data from TMDB API
    fetch(`https://api.themoviedb.org/3/search/person?query=${QUERY}&api_key=${API_KEY}`)
      .then((res) => res.json()) // Convert the response to JSON
      .then((data) => {
        setPeople(data.results || []); // Store results in state
      })
  }, []);

  const handlePersonClick = (person) => {
    // Set the selected person when a button is clicked
    setSelectedPerson(person);

    // Fetch the known-for movies of the selected person
    fetch(
      `https://api.themoviedb.org/3/person/${person.id}/movie_credits?api_key=${API_KEY}`
    )
      .then((res) => res.json()) 
      .then((data) => {
        setKnownForMovies(data.cast || []); // Store the list of known-for movies in state
      })
      };

  return (
    <div>
      <h1>TMDB Person Search</h1>

      {/* Show the number of people found */}
      <p>Results found: {people.length}</p>

      {/* Render buttons for each person */}
      <div>
        {people.map((person) => (
          <button
            key={person.id}
            onClick={() => handlePersonClick(person)} // Set selected person on button click
          >
            {person.name}
          </button>
        ))}
      </div>

      {/* Render the selected person's details */}
      {selectedPerson && (
        <div>
          <h2>Selected Person:</h2>
          <Person
            key={selectedPerson.id}
            name={selectedPerson.name}
            knownForDepartment={selectedPerson.known_for_department}
            id={selectedPerson.id}
          />

          {/* Render the known-for movies of the selected person */}
          {knownForMovies.length > 0 && (
            <div>
              <h3>Known For:</h3>
              <div>
                {knownForMovies.map((movie) => (
                  <div key={movie.id}>
                    <h4>{movie.title}</h4>
                    <p>Release Date: {movie.release_date}</p>
                    <p>{movie.overview}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

            {/* Render the person's images */}
            <ImagesFor id={selectedPerson.id} />
          </div>
      )}
    </div>
  );
}

export default App;
