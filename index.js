import { calculate } from "./calkulator.js";

const imputANode = document.querySelector('.js-number-a');

const imputBNode = document.querySelector('.js-number-b');

const selectOperetionNode = document.querySelector('.select-operation');

const btnResultNode = document.querySelector('.js-btn-result');

const outputNode = document.querySelector('.js-output');


btnResultNode.addEventListener('click', (event) => {
    event.preventDefault();

    const a = Number(imputANode.value); 
    const b = Number(imputBNode.value); 
    const operation = selectOperetionNode.value;

    const result = calculate({a, b, operation});

    outputNode.textContent = `Результат ${result}`
})