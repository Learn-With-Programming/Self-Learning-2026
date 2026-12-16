/**
 * student mini student check system
 */
let students = [
  {
    name: "Rahim",
    marks: 80,
  },
  {
    name: "Karim",
    marks: 20,
  },
  {
    name: "Sumon",
    marks: 60,
  },
];

function checkResult(marks) {
  if (marks >= 33) {
    return "Pass";
  } else {
    return "Fail";
  }
}

for (let i = 0; i < students.length; i++) {
  let result = checkResult(students[i].marks);
  console.log(students[i].name + ": " + result);
}
