const prompt = require('prompt-sync')();

const CONTRASENYA = "SMX2026";

while (true) {
    let password = prompt("Introdueix la contrasenya: ");

    if (password === CONTRASENYA) {
        console.log("Accés autoritzat!");
        break;
    } else {
        console.log("Contrasenya incorrecta.");
    }
}
