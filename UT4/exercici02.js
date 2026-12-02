const prompt = require('prompt-sync')();

let num = Number(prompt("Digues un numero enter positiu: "));
let resultat;

for (let i = 1; i <= 10; i++) {
    resultat = (num * i)
    console.log(num + " X " + i + " = " + resultat);
}