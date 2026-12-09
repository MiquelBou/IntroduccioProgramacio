const prompt = require("prompt-sync")();
let numero = Number(prompt("Introdueix un número:"));
for (let i = numero; i >= 0; i--) {
    console.log(i);
}
console.log("La classe comença ara!");