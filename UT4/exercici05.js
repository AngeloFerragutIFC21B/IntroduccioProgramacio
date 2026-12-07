const prompt = require('prompt-sync')();

let nota;
let numNotes = 0;
let sumaNotes = 0;
let mitjaNotes = 0;

while (true) {
    nota = Number(prompt("Introdueix una nota (-1 per acabar): "));
    
    if (nota > -1) {
        sumaNotes += nota;
        numNotes++;
    } else {
        break;
    }
}

if (numNotes > 0) {
    mitjaNotes = (sumaNotes / numNotes);

    console.log();
    console.log("Nombre de notes: " + numNotes);
    console.log("Suma total: " + sumaNotes);
    console.log("Mitjana: " + mitjaNotes);
} else {
    console.log("No s'ha introduït cap nota: no es pot calcular la mitjana.");
}
