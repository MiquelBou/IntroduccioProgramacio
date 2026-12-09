const prompt = require('prompt-sync')();

let numero = Number(prompt("Introdueix un numero: "));

let suma = 0;
let i = 1;
while (i <= numero) {
    suma += i;
    i++;
}
console.log(`La suma de los numeros de 1'1 al ${numero} es: ${suma}`)