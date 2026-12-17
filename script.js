const button = document.getElementById("myButton");

const messages = [
  "Hello!",
  "I am learning JavaScript!",
  "The button is working!"
];

let index = 0;

button.addEventListener("click", function () {
  document.querySelector("p").textContent = messages[index];
  index++;

  if (index >= messages.length) {
    index = 0;
  }
});
