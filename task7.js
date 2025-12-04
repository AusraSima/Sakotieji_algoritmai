"use strict"

const a = +prompt("Iveskite reiksme a");
const b = +prompt("Iveskite reiksme b");
const version = +prompt("Iveskite varianto numeri");

let x;
switch (version) {
    case 1:
        x = a * b + 3;
        document.getElementById("content").innerHTML = `Atsakymas: ${x}`;
        break;
    case 2:
        x = a + b;
        document.getElementById("content").innerHTML = `Atsakymas: ${x}`;
        break;
    case 3:
        x = a - b;
        document.getElementById("content").innerHTML = `Atsakymas: ${x}`;
        break;
}

