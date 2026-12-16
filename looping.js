// reverse 10 form 1 number
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// hello word 5 count run
for (let i = 1; i <= 5; i++) {
  console.log("Hello");
}

//even number running
for (let i = 2; i <= 10; i += 2) {
  console.log(i);
}

//odd number running
for (let i = 1; i <= 10; i += 2) {
  console.log(i);
}

let sum = 0; //even number sum
for (let i = 2; i <= 10; i+=2) {
  console.log((sum = sum + i));
}

/**
 
let sum = 0;
for (let i = 1; i <=10; i+=2) {
  console.log((sum = sum + i));
}

let sum = 0;
for (let i = 1; i <=10; i++) {
  console.log((sum = sum + i));
}
 */

let sum = 0;

let i = 1;
while (i <= 10) {
  console.log((sum = sum + i));
  i++;
}

let i = 2;

while (i <= 10) {
    console.log(i);
    i += 2;
}

let sum = 0; //1 to 10 even number sum
for (let i = 2; i <= 10; i+=2) {
  console.log((sum = sum + i));
}

//1 to 10 even number sum
let sum = 0;
let i = 1;
while (i <= 10) {
  console.log((sum = sum + i));
  i+=2;
}

let i = 5;

while (i <= 20) {
    console.log(i);
    i += 5;
}

let i = 1;
do {
    console.log(i);
    i++;
} while (i <= 5);

// 5 are nmeta
let number = 10;
for (let i = 1; i <= 10; i++) {
  let result = number * i;
  console.log(number + "x" + i + "=" + result);
}

/**
 //star looping for loop
for (let i = 1; i <= 5; i++) {
  let star = "";

  for (let j = 1; j <= i; j++) {
    star = star + "*";
  }
  console.log(star);
}
 */
