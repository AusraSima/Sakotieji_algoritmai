"use strict";

const grade1 = +prompt("Koks pirmas pazymys?");
const grade2 = +prompt("Koks antras pazymys?");
const grade3 = +prompt("Koks trecias pazymys?");
const grade4 = +prompt("Koks ketvirtas pazymys?");
const grade5 = +prompt("Koks penktas pazymys?");

const average = (grade1 + grade2 + grade3 + grade4 + grade5) / 5;

if (average > 9) {
  alert("Petriukas gaus 3 saldainius");
} else {
  if (average <= 9 && average >= 7) {
    alert("Petriukas gaus 2 saldainius");
  } else {
    alert("Petriukas gaus 1 saldaini");
  }
}