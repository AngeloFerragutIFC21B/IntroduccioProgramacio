const prompt = require('prompt-sync')();

let velCon = Number(prompt("Velocitat contractada (Mbps): "));
let velMes = Number(prompt("Velocitat mesurada al test (Mbps): "));
let ping = Number(prompt("Ping(ms): "));
let perdua = Number(prompt("Pèrdua de paquets: "));
let validacio = true

if (velCon <= 0 || velMes <= 0 || ping <= 0 ||) {
    validacio = false
    console.log("Dades no valides");
}

