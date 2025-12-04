"use strict"

const averageA = +prompt("Klases a vidurkis");
const averageB = +prompt("Klases b vidurkis");
const averageC = +prompt("Klases c vidurkis");
const averageD = +prompt("Klases d vidurkis");

const best = Math.max(averageA, averageB, averageC, averageD);

if (best == averageA) {
    const dif1 = (averageA - averageB).toFixed(1);
    const dif2 = (averageA - averageC).toFixed(1);
    const dif3 = (averageA - averageD).toFixed(1);
    alert(`Didziausias vidurkis ${best}`);
    alert(` Kitu klasiu vidurkiai skiriasi: ${dif1}, ${dif2}, ${dif3}`);
} else {
    if (best == averageB) {
        const dif1 = (averageB - averageA).toFixed(1);
        const dif2 = (averageB - averageC).toFixed(1);
        const dif3 = (averageB - averageD).toFixed(1);
        alert(`Didziausias vidurkis ${best}`);
        alert(` Kitu klasiu vidurkiai skiriasi: ${dif1}, ${dif2}, ${dif3}`);
    } else {
        if (best == averageC) {
            const dif1 = (averageC - averageA).toFixed(1);
            const dif2 = (averageC - averageB).toFixed(1);
            const dif3 = (averageC - averageD).toFixed(1);
            alert(`Didziausias vidurkis ${best}`);
            alert(` Kitu klasiu vidurkiai skiriasi: ${dif1}, ${dif2}, ${dif3}`);
        } else {
            const dif1 = (averageD - averageA).toFixed(1);
            const dif2 = (averageD - averageB).toFixed(1);
            const dif3 = (averageD - averageC).toFixed(1);
            alert(`Didziausias vidurkis ${averageD}`);
            alert(` Kitu klasiu vidurkiai skiriasi: ${dif1}, ${dif2}, ${dif3}`);
        }
    }
}