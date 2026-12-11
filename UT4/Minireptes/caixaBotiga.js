const prompt = require('prompt-sync')();

let articles = 0;
let acuImport = 0;
let opcio;

do {
    console.log("");
    console.log("=== CAIXA · NETLLEVANT ===");
    console.log("1. Afegir producte");
    console.log("2. Veure el tiquet");
    console.log("3. Buidar el tiquet");
    console.log("0. Cobrar i sortir");
    opcio = Number(prompt("Ocpió: "));

    switch (opcio) {
    case 1:
        console.log("");
        console.log("--- CATÀLEG ---");
        for (let codi = 1; codi <= 5; codi++) {
            let nom;
            let preu;
            switch (codi) {
                case 1:
                    nom = "Ratolí";
                    preu = 15;
                    break;
                case 2:
                    nom = "Teclat";
                    preu = 25;
                    break;
                case 3:
                    nom = "Auriculars";
                    preu = 40;
                    break;
                case 4:
                    nom = "Cable HDMI";
                    preu = 8;
                    break;
                case 5:
                    nom = "Memòria USB";
                    preu = 12;
                    break;
            }
            console.log(codi + ". " + nom + " " + preu + " €");
        }
            let codiProducte = Number(prompt("Codi del producte: "));

            while (codiProducte <= 0 || codiProducte > 5) {
                console.log("Codi no vàlid.");
                codiProducte = Number(prompt("Codi del producte: "));
            }

            switch (codiProducte) {
                case 1:
                    nom = "Ratolí";
                    preu = 15;
                    break;
                case 2:
                    nom = "Teclat";
                    preu = 25;
                    break;
                case 3:
                    nom = "Auriculars";
                    preu = 40;
                    break;
                case 4:
                    nom = "Cable HDMI";
                    preu = 8;
                    break;
                case 5:
                    nom = "Memòria USB";
                    preu = 12;
                    break;
            }

            let quantitat = Number(prompt("Quantitat: "));

            while (quantitat <= 0) {
                console.log("La quantitat ha de ser 1 o més.");
                quantitat = Number(prompt("Quantitat: "));
            }

            let preuTotalProducte = (preu * quantitat);

            console.log("Afegit: " + quantitat + " x " + nom + " = " + preuTotalProducte + " €");
            articles += quantitat;
            acuImport += preuTotalProducte
            break;
    case 2:
        console.log("Tiquet: " + articles + " articles · " + acuImport + " €");
        break;
    case 3:
        articles = 0;
        acuImport = 0;
        console.log("Tiquet buidat.");
        break;
    case 0:
        opcio = 0;
        break;
    default:
        console.log("Opció no vàlida.");
        continue;
}
} while (opcio !== 0);

if (opcio === 0 && articles === 0) {
    console.log("No hi ha cap producte al tiquet. Fins aviat!");
} else if (opcio === 0 && articles > 0) {
    let descompte = acuImport >= 100 ? 10 : acuImport >= 50 ? 5 : 0;

    console.log("");
    console.log("--- COBRAMENT ---");
    console.log("Articles: " + articles);
    console.log("Import: " + acuImport + " €");
    console.log("Descompte: -" + descompte + " €");
    
    let totalPaga = (acuImport - descompte);

    console.log("TOTAL A PAGAR: " + totalPaga + " €");

    let importClient = Number(prompt("Import lliurat pel client: "));

    while (importClient < totalPaga) {
        let insuImport = -(importClient - totalPaga);
        console.log("Import insuficient. Falten " + insuImport + " €");
        importClient = Number(prompt("Import lliurat pel client: "));
    }

    let canvi = -(totalPaga - importClient)
    console.log("Canvi: " + canvi + " €")
    console.log("Gràcies per la compra!");
}