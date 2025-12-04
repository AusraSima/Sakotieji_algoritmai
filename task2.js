"use strict";

let weight = +prompt("Kiek sveria varle?");
weight /= 1000;
const quantity = +prompt("Kiek varliu norima stebeti?");

const totalWeight = weight * quantity;

if (totalWeight > 5) {
  alert("Varliu stebejimui pakanka");
} else {
  alert("Varliu stebejimui per mazai");
}
