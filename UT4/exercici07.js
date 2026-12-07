const prompt = require('prompt-sync')();

let opcio;

do {
    console.log("===== NETLLEVANT =====");
    console.log("1. Consultar ordinadors");
    console.log("2. Consultar perifèrics");
    console.log("3. Consultar serveis tècnics");
    console.log("0. Sortir");
    opcio = Number(prompt("Tria una opció: "));

    if (opcio === 1 ) {
        console.log("Has seleccionat ordinadors.");
    } else if (opcio === 2 ) {
        console.log("Has seleccionat perifèrics.");
    } else if (opcio === 3 ) {
        console.log("Has seleccionat serveis tècnics.");
    } else if (opcio === 0 ) {
        console.log("Gràcies per visitar NETLLEVANT!");
        break;
    } else {
        console.log("Opció no vàlida.");
    }
    console.log();
} while (opcio > 0 || opcio <= 3);