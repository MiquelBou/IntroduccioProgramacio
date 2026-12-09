const prompt = require("prompt-sync")();
let numero = Number(prompt("Introdueix un numero:"));
for (let i = 1; i <= 10; i++) {
    console.log(numero * i);
}