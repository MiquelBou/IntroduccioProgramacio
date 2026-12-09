const prompt = require('prompt-sync')();

const CONTRASENYA = `SMX2026`;

while (true) {
    let intent = prompt(`Introdueix la contrasenya: `);

    if (intent === CONTRASENYA) {
        console.log(`Acces autoritzat!`);
        break;
    } else {
        console.log(`Contrasenya incorrecta.`);
    }
}
