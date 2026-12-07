const prompt = require('prompt-sync')();

let edat;

do {
    edat = Number(prompt("Introdueix la teva edat: "));

    if (edat < 16 || edat > 100) {
        console.log("Edat incorrecta. Torna-ho a provar.");
    }

} while (edat < 16 || edat > 100);

console.log("Edat registrada correctament!");