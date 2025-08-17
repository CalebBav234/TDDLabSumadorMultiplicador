import sumar from "./sumador.js";
import multiplicar from "./multiplicador.js";

const first = document.querySelector("#primer-numero");
const second = document.querySelector("#segundo-numero");
const div = document.querySelector("#resultado-div");


const sumarBtn = document.querySelector("#sumar-button");
const multiplicarBtn = document.querySelector("#multiplicar-button");

sumarBtn.addEventListener("click", () => {
  const firstNumber = parseFloat(first.value);
  const secondNumber = parseFloat(second.value);
  div.innerHTML = "<p>" + sumar(firstNumber, secondNumber) + "</p>";
});

multiplicarBtn.addEventListener("click", () => {
  const firstNumber = parseFloat(first.value);
  const secondNumber = parseFloat(second.value);
  div.innerHTML = "<p>" + multiplicar(firstNumber, secondNumber) + "</p>";
});