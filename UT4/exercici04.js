const prompt = require('prompt-sync')();

let num = Number(prompt("Digues un numero enter positiu: "));
let suma = 0;
let i = 1;

while (i <= num) {
    (suma += i);
    i++;
}

console.log("La suma dels números de l'1 al " + num + " és: " + suma);