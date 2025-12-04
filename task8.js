"use strict"

const a = +prompt("Iveskire reiksme a");
const b = +prompt("Iveskire reiksme b");
const c = +prompt("Iveskire reiksme c");

let multiple = 0;
if (a % 3 == 0 && multiple == 0) { multiple = a;}
if (b % 3 == 0 && multiple == 0) { multiple = b;}
if (c % 3 == 0 && multiple == 0) { multiple = c;}
if (multiple > 0)
    {
        document.getElementById("content").innerHTML = `Atsakymas: ${multiple}`;
    }
    else 
        {
            document.getElementById("content").innerHTML = "Atsakymas: nera";
        }


