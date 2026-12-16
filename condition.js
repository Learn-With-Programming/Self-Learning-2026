/**
 * * ==	সমান (Value তুলনা)
 * * === Value এবং Type সমান
 * != সমান নয়
 * * >=	বড় অথবা সমান
 * * <=	ছোট অথবা সমান
 */

let Marks = 40;
if (Marks >= 80) {
  console.log("A+");
} else if (Marks >= 70) {
  console.log("A");
} else if (Marks >= 60) {
  console.log("B");
} else if (Marks >= 33) {
  console.log("Pass");
} else {
  console.log("F");
}

let unit = 250;
let bill = 0;

if (unit <= 100) {
  bill = unit * 5;
} else if (unit <= 200) {
  bill = 100 * 5 + (unit - 100) * 7;
} else {
  bill = 100 * 5 + 100 * 7 + (unit - 200) * 10;
}

console.log(bill);
