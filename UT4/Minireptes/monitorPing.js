const prompt = require('prompt-sync')();

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===");

const MAX_MESURES = 10
const MIN_MESURES = 3

let mesures;
let ping;

do {
    mesures = Number(prompt("Quantes mesures vols fer (3-10)?: "));

    if (mesures < MIN_MESURES || mesures > MAX_MESURES) {
        console.log("Has d'indicar un número entre 3 i 10.");
    }
} while (mesures < MIN_MESURES || mesures > MAX_MESURES);

for  (let i = 1; i <= mesures; i++) {
    ping = Number(prompt("Ping de la mesura " + i + " (ms, 0 = perdut): "));

    while (ping < 0) {
        console.log("El ping no pot ser negatiu.");
        ping = Number(prompt("Ping de la mesura " + i + " (ms, 0 = perdut): "));
    }
    console.log(ping);
}
