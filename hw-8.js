const welcomeTitle = document.querySelector("#welcome-title");
const toggleTitleButton = document.querySelector("#toggle-title");
const changeTitleButton = document.querySelector("#change-title");
const colorExample = document.querySelector("#color-example");
const changeColorButton = document.querySelector("#change-color");
const changeDescriptionsButton = document.querySelector("#change-descriptions");
const addParagraphButton = document.querySelector("#add-paragraph");
const removeDescriptionButton = document.querySelector("#remove-description");

for (const description of document.querySelectorAll(".description")) {
  description.textContent = "Измененный текст";
}

toggleTitleButton.addEventListener("click", () => {
  welcomeTitle.hidden = !welcomeTitle.hidden;
  toggleTitleButton.setAttribute("aria-pressed", String(welcomeTitle.hidden));
  toggleTitleButton.textContent = welcomeTitle.hidden ? "Показать заголовок" : "Скрыть заголовок";
});

changeColorButton.addEventListener("click", () => {
  colorExample.style.color = "blue";
});

changeTitleButton.addEventListener("click", () => {
  welcomeTitle.textContent = "Привет, мир!";
});

changeDescriptionsButton.addEventListener("click", () => {
  for (const description of document.querySelectorAll(".description")) {
    description.textContent = "Новый текст";
  }
});

addParagraphButton.addEventListener("click", () => {
  const paragraph = document.createElement("p");
  paragraph.textContent = "Новый абзац";
  document.body.appendChild(paragraph);
});

removeDescriptionButton.addEventListener("click", () => {
  document.querySelector(".description")?.remove();
});
