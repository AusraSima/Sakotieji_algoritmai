"use strict"

const birds1 = +prompt("Kiek liko rusies birds1?");
const birds2 = +prompt("Kiek liko rusies birds2?");
const birds3 = +prompt("Kiek liko rusies birds3?");

let biggest;
let middle;
let lowest;

if (birds1 >= birds2 && birds1 >= birds3) {
    biggest = birds1;
    if (birds2 >= birds3) {
        middle = birds2;
        lowest = birds3;
    }
    else {
        middle = birds3;
        lowest = birds2;
    }
}
else {
    if (birds2 > birds1 && birds2 >= birds3) {
        biggest = birds2
        if (birds1 >= birds3) {
            middle = birds1;
            lowest = birds3
        }
        else {
            middle = birds3;
            lowest = birds1
        }
    }
    else {
        biggest = birds3
        if (birds1 >= birds2) {
            middle = birds1;
            lowest = birds2;
        }
        else {
            middle = birds2;
            lowest = birds1;
        }
    }
}

const dif = biggest - lowest;
document.getElementById("content").innerHTML = `
  ${biggest}<br>
  ${middle}<br>
  ${lowest}<br>
  Skirtumas tarp didžiausio ir mažiausio kiekio: ${dif}
`;
