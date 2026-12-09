const prompt = require('prompt-sync')();

let opcio;

do {
    console.log(`===== NETLLEVANT =====`);
    console.log(`1. Consultar ordinadors`);
    console.log(`2. Consultar periferics`);
    console.log(`3. Consultar serveis tecnics`);
    console.log(`0. Sortir`);

    opcio = Number(prompt(`Tria una opcio: `));

    switch (opcio) {
        case 1:
            console.log(`Has seleccionat ordinadors.`);
            break;
        case 2:
            console.log(`Has seleccionat periferics.`);
            break;
        case 3:
            console.log(`Has seleccionat serveis tecnics.`);
            break;
        case 0:
            console.log(`Gracies per visitar NETLLEVANT!`);
            break;
        default:
            console.log(`Opcio no valida.`);
            break;
    }
} while (opcio !== 0);
