const gallery = document.querySelector("#gallery");
const modal = document.querySelector("#modal");
const modalName = document.querySelector("#modal-name");
const modalImage = document.querySelector("#modal-image");
const modalVotes = document.querySelector("#modal-votes");
const voteBtn = document.querySelector("#vote-btn");
const resetBtn = document.querySelector("#reset-btn");
const closeBtn = document.querySelector("#close-btn");
const form = document.querySelector("#add-animal-form");

let currentAnimal = null;

fetch("http://localhost:3000/characters")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((animal) => renderCard(animal));
  });

function renderCard(animal) {
  const card = document.createElement("div");
  card.classList.add("card");
  card.innerHTML = `
    <img src="${animal.image}" alt="${animal.name}">
    <h3>${animal.name}</h3>
  `;
  card.addEventListener("click", () => showModal(animal));
  gallery.appendChild(card);
}

function showModal(animal) {
  currentAnimal = animal;
  modalName.textContent = animal.name;
  modalImage.src = animal.image;
  modalVotes.textContent = animal.votes;
  modal.classList.remove("hidden");
}

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});

voteBtn.addEventListener("click", () => {
  if (currentAnimal) {
    currentAnimal.votes++;
    modalVotes.textContent = currentAnimal.votes;
  }
});

resetBtn.addEventListener("click", () => {
  if (currentAnimal) {
    currentAnimal.votes = 0;
    modalVotes.textContent = 0;
  }
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.querySelector("#new-name").value;
  const image = document.querySelector("#new-image").value;

  const newAnimal = { id: Date.now(), name, image, votes: 0 };
  renderCard(newAnimal);
  form.reset();
});
