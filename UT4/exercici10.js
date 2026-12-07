const prompt = require('prompt-sync')();

const CONTRASENYA = "LLEVANT";
let password;
let intents = 1;

while (intents <= 5) {
    console.log("Intent " + intents + " de 5");
    password = prompt("Introdueix la contrasenya: ");

    if (password === CONTRASENYA) {
        console.log("Accés autoritzat!");
        break;
    } else {
        console.log("Contrasenya incorrecta.");
        intents++;
        continue;
    }
}

if (intents > 5) {
    console.log("Accés bloquejat!");
}
