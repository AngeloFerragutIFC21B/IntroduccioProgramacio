const prompt = require('prompt-sync')();

const nomEmpresa = "NetLlevant";
const anyActual = 2026;

let nomEquip = String(prompt("Nom de l'equip: "));
let memRAM = Number(prompt("Memòria RAM (GB): "));
let capacitatDisc = Number(prompt("Capacitat del disc (GB): "));
let anyCompra = Number(prompt("Any de compra: "));
let garantia = Boolean(prompt("Esta en garantia? (si/no): "));
let adrecaIP;

let memRAMtotal = (memRAM * 1024);
let capacitatDiscTotal = (capacitatDisc / 1024);
let antiguetat = (anyActual - anyCompra);

console.log();
console.log("===== " + nomEmpresa + "· INVENTARI =====");
console.log("Equip: " + nomEquip);
console.log("RAM: " + memRAMtotal);
console.log("Disc: " + capacitatDiscTotal);
console.log("Antiguetat:" + antiguetat);
console.log("En garantia:" + garantia);
console.log();
console.log("--- TIPUS DE DADES ---");
console.log("nomEquip: " + typeof(nomEquip));
console.log("memRAM: " + typeof(memRAM));
console.log("capacitatDisc: " + typeof(capacitatDisc));
console.log("anyCompra: " + typeof(anyCompra));
console.log("garantia: " + typeof(garantia));
console.log("adrecaIP: " + typeof(adrecaIP));

/*
La variable de la adreça IP surt amb el typeof "undefined".
el motiu de aixó es perque a la seva variable aun no le hem
asignat ningun valor.
*/
