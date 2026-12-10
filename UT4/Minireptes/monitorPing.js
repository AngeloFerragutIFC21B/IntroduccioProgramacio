const prompt = require('prompt-sync')();

console.log("=== MONITOR DE CONNEXIÓ · NETLLEVANT ===");

const MAX_MESURES = 10
const MIN_MESURES = 3

let mesures;

do {
    mesures = Number(prompt("Quantes mesures vols fer (3-10)?: "));

    if (mesures < MIN_MESURES || mesures > MAX_MESURES) {
        console.log("Has d'indicar un número entre 3 i 10.");
    }
} while (mesures < MIN_MESURES || mesures > MAX_MESURES);

let ping;
let enviats = 0;
let rebuts = 0;
let perduts = 0;
let maxim;
let minim;
let mitja;
let qualitat;

for  (let i = 1; i <= mesures; i++) {
    ping = Number(prompt("Ping de la mesura " + i + " (ms, 0 = perdut): "));

   
    while (ping < 0) {
            console.log("El ping no pot ser negatiu.");
            ping = Number(prompt("Ping de la mesura " + i + " (ms, 0 = perdut): "));
        }
    
    enviats++

    if (ping === 0) {
        perduts++;
        console.log("Mesura " + i + ": PERDUT")
        
        if (perduts === 3) {
            break;
        } else {
            continue;
        }
    } else if (ping > 0) {
        rebuts++;

        let barra = "";

        for (let j = 10; j <= ping; j += 10) {
        barra += "#";
        }
        console.log("Mesura " + i + ": " + barra + " " + ping + " ms");
    }

    if (rebuts === 1 || ping < minim) minim = ping;
    if (rebuts === 1 || ping > maxim) maxim = ping;
}

console.log("");
console.log("--- RESULTATS ---");

if (perduts === 3) {
    console.log("Prova aturada: 3 paquets perduts seguits.");
}

let percenPerduts = (perduts / enviats) * 100;

mitja = (maxim + minim) / 2;

if (mitja < 50) {
    qualitat = "BONA";
} else if (mitja > 50 || mitja < 150) {
    qualitat = "ACCEPTABLE";
} else if (mitja > 150) {
    qualitat = "DOLENTA";
}

if (rebuts === 0) {
    qualitat = "SENSE CONEXIÓ";
}

if (percenPerduts > 20) {
    qualitat = "INESTABLE";
}

console.log("Paquets enviats: " + enviats);
console.log("Paquets rebuts: " + rebuts);
console.log("Paquets perduts: " + perduts + " " + "(" + percenPerduts + ") %");

if (rebuts === 0) {
    console.log("Qualitat = " + qualitat);
} else {
    console.log("Ping mínim: " + minim);
    console.log("Ping màxim: " + maxim);
    console.log("Ping mitjà: " + mitja);
    console.log("Qualitat = " + qualitat);
}

