const prompt = require('prompt-sync')();

const LIMITOCTET = 255;
const LIMITAULES = 4;
const LIMITEQUIPS = 30;

console.log("=== PLA D'ADREÇAMENT · NETLLEVANT ===");

let tercerOctet;

do {
    tercerOctet = Number(prompt("Tercer octet de la xarxa (192.168.X.0): "));
} while (tercerOctet < 0 || tercerOctet > LIMITOCTET);

let numAules;

do {
    numAules = Number(prompt("Nombre d'aules (1-4): "));
} while (numAules < 0 || numAules > LIMITAULES);

let equipsAules;

do {
    equipsAules = Number(prompt("Equips per aula (1-30): "));
} while (equipsAules < 0 || equipsAules > LIMITEQUIPS);

console.log("");
console.log("Xarxa: 192.168." + tercerOctet + ".0/24 · Router: 192.168." + tercerOctet + ".1");

let i = 0;
let w = 0;

for (let a = 1; a <= numAules; a++) {
    
    let nombreAula;
    let primeraAdreça = (a * 50)
    let numero;

    switch (a) {
    case 1:
        nombreAula = "Xarxes"
        console.log("");
        console.log("--- AULA " + a + " · " + nombreAula + " ---");
        console.log("Impresora --> 192.168." + tercerOctet + "." + primeraAdreça);
        w++;

        for (let e = 1; e <= equipsAules; e++ && i++) {
            numero = e < 10 ? "0" + e : e;
            console.log("A" + a + "-PC" + numero + " --> 192.168." + tercerOctet + "." + (primeraAdreça + e));
        }

        console.log("Disctribució:");

        for (let primer = 1; primer <= equipsAules; primer += 5) {
        let fila = "";
        for (e = primer; e < primer + 5 && e <= equipsAules; e++) {
            numero = e < 10 ? "0" + e : e;
            fila +=  "[" + String(numero) + "] ";
            }
        console.log(fila);
        }
        break;
    case 2:
        nombreAula = "Sistemes"
        console.log("");
        console.log("--- AULA " + a + " · " + nombreAula + " ---");
        console.log("Impresora --> 192.168." + tercerOctet + "." + primeraAdreça);
        w++;

        for (let e = 1; e <= equipsAules; e++ && i++) {
            numero = e < 10 ? "0" + e : e;
            console.log("A" + a + "-PC" + numero + " --> 192.168." + tercerOctet + "." + (primeraAdreça + e));
        }

        console.log("Disctribució:");

        for (let primer = 1; primer <= equipsAules; primer += 5) {
        let fila = "";
        for (e = primer; e < primer + 5 && e <= equipsAules; e++) {
            numero = e < 10 ? "0" + e : e;
            fila +=  "[" + String(numero) + "] ";
            }
        console.log(fila);
        }
        break;
    case 3:
        nombreAula = "Programació"
        console.log("");
        console.log("--- AULA " + a + " · " + nombreAula + " ---");
        console.log("Impresora --> 192.168." + tercerOctet + "." + primeraAdreça);
        w++;

        for (let e = 1; e <= equipsAules; e++ && i++) {
            numero = e < 10 ? "0" + e : e;
            console.log("A" + a + "-PC" + numero + " --> 192.168." + tercerOctet + "." + (primeraAdreça + e));
        }

        console.log("Disctribució:");

        for (let primer = 1; primer <= equipsAules; primer += 5) {
        let fila = "";
        for (e = primer; e < primer + 5 && e <= equipsAules; e++) {
            numero = e < 10 ? "0" + e : e;
            fila +=  "[" + String(numero) + "] ";
            }
        console.log(fila);
        }
        break;
    case 4:
        nombreAula = "Taller"
        console.log("");
        console.log("--- AULA " + a + " · " + nombreAula + " ---");
        console.log("Impresora --> 192.168." + tercerOctet + "." + primeraAdreça);
        w++;

        for (let e = 1; e <= equipsAules; e++ && i++) {
            numero = e < 10 ? "0" + e : e;
            console.log("A" + a + "-PC" + numero + " --> 192.168." + tercerOctet + "." + (primeraAdreça + e));
        }

        console.log("Disctribució:");

        for (let primer = 1; primer <= equipsAules; primer += 5) {
        let fila = "";
        for (e = primer; e < primer + 5 && e <= equipsAules; e++) {
            numero = e < 10 ? "0" + e : e;
            fila +=  "[" + String(numero) + "] ";
            }
        console.log(fila);
        }
        break;
    }
}

let adreOcupades = (i + w + 1);

console.log("");
console.log("--- RESUM ---");
console.log("Equips: " + i);
console.log("Adreces ocupades: " + adreOcupades);
console.log("Adreces lliures: " + (254 - adreOcupades));

