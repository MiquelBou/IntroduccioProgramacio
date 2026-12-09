const prompt = require("prompt-sync")();
let numero = Number(prompt("Introdueix un numero:"));
for (let i = numero; i >= 0; i--) {
    console.log(i);
}
console.log("La classe comenca ara!");