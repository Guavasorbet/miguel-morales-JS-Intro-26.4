// ----- Dog API Explorer -----
const output = document.getElementById("api-output");
const breedsButton = document.getElementById("breeds-btn");
const randomButton = document.getElementById("random-btn");

// Show an error message on the page
function showError(message) {
  output.innerHTML = "";
  const errorText = document.createElement("p");
  errorText.className = "error";
  errorText.innerText = message;
  output.appendChild(errorText);
}

// Endpoint 1: list of all breeds
function getBreeds() {
  output.innerHTML = "<p>Loading breeds...</p>";

  fetch("https://dog.ceo/api/breeds/list/all")
    .then(function (response) {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    })
    .then(function (data) {
      const breeds = Object.keys(data.message);
      console.log(breeds);

      output.innerHTML = "";
      const heading = document.createElement("h2");
      heading.innerText = `${breeds.length} Dog Breeds`;
      output.appendChild(heading);

      const breedList = document.createElement("ul");
      breedList.className = "breed-list";
      for (let i = 0; i < breeds.length; i++) {
        const breed = document.createElement("li");
        breed.innerText = breeds[i];
        breedList.appendChild(breed);
      }
      output.appendChild(breedList);
    })
    .catch(function (error) {
      console.error("Error fetching breeds:", error);
      showError("Sorry, the breed list couldn't be loaded. Please try again.");
    });
}

// Endpoint 2: one random dog photo
function getRandomDog() {
  output.innerHTML = "<p>Fetching a dog...</p>";

  fetch("https://dog.ceo/api/breeds/image/random")
    .then(function (response) {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    })
    .then(function (data) {
      console.log(data);

      output.innerHTML = "";
      const photo = document.createElement("img");
      photo.src = data.message;
      photo.alt = "A random dog from the Dog API";
      photo.className = "dog-photo";
      output.appendChild(photo);
    })
    .catch(function (error) {
      console.error("Error fetching dog photo:", error);
      showError("Sorry, a dog photo couldn't be loaded. Please try again.");
    });
}

// Task 7: buttons switch between the two data types
breedsButton.addEventListener("click", getBreeds);
randomButton.addEventListener("click", getRandomDog);

// Load a random dog by default when the page opens
getRandomDog();