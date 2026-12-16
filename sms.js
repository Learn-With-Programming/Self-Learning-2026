let student = [
  {
    name: "Sadia",
    marks: 50,
  },
  {
    name: "Muzahid",
    marks: 60,
  },
  {
    name: "Kamal",
    marks: 40,
  },
  {
    name: "Ratul",
    marks: 30,
  },
  {
    name: "Sadia",
    marks: 80,
  },
  {
    name: "Sadia",
    marks: 33,
  },
];

const checkResult = (marks) => {
  if (marks >= 80) {
    return "Pass: (A+)";
  } else if (marks >= 70) {
    return "Pass: (A)";
  } else if (marks >= 60) {
    return "Pass: (A-)";
  } else if (marks >= 50) {
    return "Pass: (B)";
  } else if (marks >= 40) {
    return "Pass: (C)";
  } else if (marks >= 33) {
    return "Pass: (D)";
  } else {
    return "Fail: (F)";
  }
};

for (let i = 0; i < student.length; i++) {
  let result = checkResult(student[i].marks);
  console.log(student[i].name + ": " + result);
}
