"use strict";

const height = +prompt("Is kokio aukscio soka parasiutininkas?");
const parashuteTime = +prompt("Per kiek laiko issiskleidzia jo parasiutas?");
// acceleration of free fall
const g = 9.8;

let fallTime = Math.sqrt((2 * height) / g);

if (fallTime > parashuteTime) {
  alert("Parasiutas issiskleis");
} else {
  alert("Parasiutas neissiskleis");
}
