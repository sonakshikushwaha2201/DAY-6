const paragraph = document.querySelector("p");
const button = document.querySelector("#addBtn");
const containerDiv = document.querySelector("#container");

paragraph.textContent = "hello guyzz..! sonakshi this side again with full of love and energy.!";

containerDiv.style.backgroundColor = "#e0e0e0";
containerDiv.style.padding = "10px";
containerDiv.style.marginTop = "10px";

button.addEventListener("click", () => {
  const newParagraph = document.createElement("p");
  newParagraph.textContent = "learning lots of new things everyday and enjoying the processs";
containerDiv.appendChild(newParagraph);
});