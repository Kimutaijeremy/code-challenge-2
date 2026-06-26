const animalList = document.querySelector("#animal-list");
const animalDetails = document.querySelector("#animal-details");
const animalName = document.querySelector("#animal-name");
const animalImage = document.querySelector("#animal-image");
const animalVotes = document.querySelector("#animal-votes");
const voteBtn = document.querySelector("#vote-btn");
const resetBtn = document.querySelector("#reset-btn");
const addAnimalForm = document.querySelector("#add-animal-form");

let animals = [];
let currentAnimal = null;
const API_URL = "http://localhost:3000/characters";

async function fetchAnimals() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) throw new Error("Network response was not ok");
    animals = await response.json();
    return animals;
  } catch (error) {
    console.error("Error fetching animals:", error);
    animals = [
      {
        id: 1,
        name: "Mr. Cute",
        image: "https://thumbs.gfycat.com/EquatorialIckyCat-max-1mb.gif",
        votes: 0,
      },
      {
        id: 2,
        name: "Mx. Monkey",
        image:
          "https://thumbs.gfycat.com/FatalInnocentAmericanshorthair-max-1mb.gif",
        votes: 0,
      },
      {
        id: 3,
        name: "Fluffy Cat",
        image: "https://media.giphy.com/media/vFKqnCdLPNOKc/giphy.gif",
        votes: 0,
      },
    ];
    return animals;
  }
}

async function addAnimal(animalData) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(animalData),
    });
    if (!response.ok) throw new Error("Failed to add animal");
    const newAnimal = await response.json();
    animals.push(newAnimal);
    return newAnimal;
  } catch (error) {
    console.error("Error adding animal:", error);
    const newAnimal = { ...animalData, id: Date.now() };
    animals.push(newAnimal);
    return newAnimal;
  }
}

function renderAnimalList() {
  animalList.innerHTML = "";

  animals.forEach((animal) => {
    const listItem = document.createElement("li");
    listItem.textContent = animal.name;
    listItem.style.cursor = "pointer";
    listItem.style.padding = "10px";
    listItem.style.borderBottom = "1px solid #ddd";
    listItem.style.transition = "background-color 0.3s";

    listItem.addEventListener("mouseenter", () => {
      listItem.style.backgroundColor = "#f0f0f0";
    });
    listItem.addEventListener("mouseleave", () => {
      listItem.style.backgroundColor = "transparent";
    });

    listItem.addEventListener("click", () => showAnimalDetails(animal));

    animalList.appendChild(listItem);
  });
}

function showAnimalDetails(animal) {
  currentAnimal = animal;

  animalName.textContent = animal.name;
  animalImage.src = animal.image;
  animalImage.alt = animal.name;
  animalVotes.textContent = animal.votes;

  animalDetails.style.display = "block";
}

function hideAnimalDetails() {
  animalDetails.style.display = "none";
  currentAnimal = null;
}

function handleVote() {
  if (!currentAnimal) return;

  currentAnimal.votes++;
  animalVotes.textContent = currentAnimal.votes;
}

function handleReset() {
  if (!currentAnimal) return;

  // Reset votes to 0
  currentAnimal.votes = 0;
  animalVotes.textContent = 0;
}

async function handleAddAnimal(event) {
  event.preventDefault();

  const formData = new FormData(event.target);
  const name = formData.get("name")?.trim();
  const image = formData.get("image")?.trim();

  if (!name || !image) {
    alert("Please fill in all fields");
    return;
  }

  const newAnimal = await addAnimal({
    name,
    image,
    votes: 0,
  });

  if (newAnimal) {
    renderAnimalList();
    event.target.reset();
  }
}

if (voteBtn) voteBtn.addEventListener("click", handleVote);
if (resetBtn) resetBtn.addEventListener("click", handleReset);
if (addAnimalForm) addAnimalForm.addEventListener("submit", handleAddAnimal);

async function init() {
  if (animalList) {
    animalList.innerHTML =
      "<li style='text-align: center; padding: 20px;'>Loading animals...</li>";
  }

  await fetchAnimals();
  renderAnimalList();

  if (animalDetails) {
    animalDetails.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", init);
