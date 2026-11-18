const prompt = require('prompt-sync')();

const preuHora = 35;
const recarrecFix = 15;
const iva = 21;
const descompte = 20;

let nomClient = prompt("Client: ");
let horesMaobra = Number(prompt("Hores de mà d'obra: "));
let costPeces = Number(prompt("Cost de les peces (€): "));
let contracte = Boolean(prompt("Té contracte de manteniment? (si/no): "));
let servei = Boolean(prompt("Servei urgent? (si/no): "));
let maObraTotal = (horesMaobra * preuHora)
let baseImposable;
let descompteResultat;
let baseIva;


if (contracte === true) {
    descompteResultat = -((maObraTotal / 100) * descompte);
} else {
    descompteResultat = 0
}

console.log();
console.log("--- PRESUPOST ---");
console.log("Client: " + nomClient);
console.log("Mà d'obra (" + horesMaobra + "): " + maObraTotal + " €");
console.log("Descompte contracte: " + descompteResultat + " €");
console.log("Peces: " + costPeces + " €");

if (servei === true) {
    console.log("Recàrrec urgència: " + recarrecFix);
}

baseImposable = ((maObraTotal - descompte) + costPeces);

if (servei === true) {
    baseImposableTotal = (baseImposable + recarrecFix);
}

baseIva = ((baseImposableTotal / 100) * iva)


console.log("Base Imposable: " + baseImposable);
console.log("IVA (" + iva + "%" + "): " + baseIva + " €");
console.log("TOTAL: " + (baseImposableTotal + baseIva));


