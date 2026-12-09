const prompt = require('prompt-sync')();

let positius = 0;
let negatius = 0;
let zeros = 0;

for (let i = 0; i < 10; i++) {
    let numero = prompt("Introdueix un número: ");
    if (numero > 0) {
        positius++;
    } else if (numero < 0) {
        negatius++;
    } else {
        zeros++;
    }
}

console.log("Números positius: " + positius);
console.log("Números negatius: " + negatius);
console.log("Zeros: " + zeros);
