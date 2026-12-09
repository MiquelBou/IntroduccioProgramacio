const prompt = require('prompt-sync')();

const CONTRASENYA = `LLEVANT`;
let intents = 1;
let autoritzat = false;

while (intents <= 5) {
    console.log(`Intent ${intents} de 5`);
    let clau = prompt(`Introdueix la contrasenya: `);

    if (clau === CONTRASENYA) {
        console.log(`Acces autoritzat!`);
        autoritzat = true;
        break;
    } else {
        console.log(`Contrasenya incorrecta.`);
    }

    intents++;
}

if (!autoritzat) {
    console.log(`Acces bloquejat!`);
}
