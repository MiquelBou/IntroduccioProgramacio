const prompt = require('prompt-sync')();

let comptador = 0;
let suma = 0;

let nota = parseFloat(prompt("Introdueix una nota (-1 per acabar): "));
while (nota !== -1) {
    suma += nota;
    comptador++;
    nota = parseFloat(prompt("Introdueix una nota (-1 per acabar): "));
}
if (comptador > 0) {
    let mitjana = suma / comptador;
console.log(`Nombre de notas: ${comptador}`);
    console.log(`Suma total: ${suma}`);
    console.log(`Mitjana: ${mitjana}`);
} else {
    console.log("No s'ha introduit cap nota: no es pot calcular la mitjana.");
}
