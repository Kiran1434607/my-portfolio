const button = document.querySelector("#greet-button");
const greeting = document.querySelector("#greeting");

button.addEventListener("click", () => {
  const nameInput = document.querySelector("#name-input");
  const name = nameInput.value.trim();

  greeting.textContent = name
    ? `Hello, ${name}!`
    : "Hello! Enter your name above.";
});