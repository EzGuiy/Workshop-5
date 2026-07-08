let studentName = "Kawin Supotnuntaboon";
let studentAge = 20;
let isGraded = "A";
let scores = [80, 95, 85];
let student = {id: "67091861", name: "Kawin Supotnuntaboon", age: "20", grade: "A"};
console.log("Name:", studentName, "Type:", typeof studentName);
console.log("Age:", studentAge, "Type:", typeof studentAge);
document.getElementById("output").innerHTML = `
    Name: ${studentName} <br>
    Age: ${studentAge} <br>
    Average Grade: ${(scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)}
`;