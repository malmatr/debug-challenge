let input = document.querySelector("#name");
let display = document.querySelector(".display");

input.addEventListener("input", function () {
  const name = input.value;
  display.textContent = name;
});

function simpleMath(a, b) {
  return a + b;
}

console.log(simpleMath(2, 3));
