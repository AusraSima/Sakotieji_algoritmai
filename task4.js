"use strict";

let aKaina = +prompt("Kaina a");
let bKaina = +prompt("Kaina b");
let n1Kiekis = +prompt("Kiekis n1");
let n2Kiekis = +prompt("Kiekis n2");
let n3Kiekis = +prompt("Kiekis n3");
let bandelesKaina = +prompt("Bandeles kaina");

if (bandelesKaina > bKaina) {
    let suma3 = (bandelesKaina * n3Kiekis).toFixed(2);
    alert(`Uz bandeles bus sumoketa: ${suma3} Lt`);
} else {
    if (bandelesKaina <= bKaina && bandelesKaina >= aKaina) {
        let suma2 = (bandelesKaina * n2Kiekis).toFixed(2);
        alert(`Uz bandeles bus sumoketa: ${suma2} Lt`);
    } else {
        let suma1 = (bandelesKaina * n1Kiekis).toFixed(2);
        alert(`Uz bandeles bus sumoketa: ${suma1} Lt`);
    }
}
