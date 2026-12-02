const prompt = require('prompt-sync')();

let num = Number(prompt("Digues un numero enter positiu: "));
let i;

for (i = 0; num >= i; num--) {
    console.log(num);
}

console.log("La classe comença ara!");
