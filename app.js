var city = prompt("Enter city name");
if (city === "karachi") {
    document.write("<h1>Welcome to city of lights</h1>");
}
else {
    document.write("check your spelling!");
}

// =============>QUESTION#2<==============

var gender = prompt("Enter ypur Gender");

if (gender === "male") {
    document.write("<h1>Good Morning Sir</h1>");
}
else if (gender === "female") {
    document.write("<h1>Good Morning Ma'am</h1>");
}

// =============>QUESTION#3<==============


var color = prompt("Enter traffic signal color");

if (color === "red") {
    alert("Must Stop");
}
else if (color === "green") {
    alert("Move now");
}

else if (color === "yellow") {
    alert("Ready to move");
}

// =============>QUESTION#4<==============

var fuel = +prompt("Enter remaining fuel in car (in litres)");
if (fuel < 0.25) {
    document.write("Please refill the fuel in your car <br>");
}


// =============>QUESTION#5<==============

// a)
var a = 4
if (++a === 5) {
    document.write("given condition for variable a is true <br>");
}
else {
    document.write("given condition for variable a is false <br>");
}
// 
// b)
var b = 82
if (b++ === 83) {
    document.write("given condition for variable b is true <br>");
}
else {
    document.write("given condition for variable b is false <br>");
}

// c)

var c = 12
if (c++ === 13) {
    document.write("condition 1 is true <br>");
}
if (c === 13) {
    document.write("condition 2 is true <br>");
}
if (++c < 14) {
    document.write("condition 3 is true <br>");
}
if (c === 14) {
    document.write("condition 4 is true <br>");
}


// d)
var materialCost = 20000
var laborCost = 2000
var totalCost = materialCost + laborCost
if (totalCost === materialCost + laborCost) {
    document.write("The cost equals <br>");
}
else {
    document.write("The cost does not equal <br>");
}

// e)
if (true) {
    document.write("True <br>");
}
if (false) {
    document.write("False <br>");
}

// f)
if ("car" < "cat") {
    document.write("car is smaller than cat");
}


// =============>QUESTION#6<==============

var marks1 = +prompt("Enter marks of subject 1");
var marks2 = +prompt("Enter marks of subject 2");
var marks3 = +prompt("Enter marks of subject 3");

var totalMarks = 300;
var obtainedMarks = marks1 + marks2 + marks3;
var percentage = (obtainedMarks / totalMarks) * 100;

document.write("<h1>Marks Sheet</h1>");
document.write("Total Marks: " + totalMarks + "<br>");
document.write("Marks Obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage.toFixed(2) + "%<br>");

if (percentage >= 80) {
    document.write("Grade: A-one<br>");
    document.write("Remarks: Excellent<br>");
}
else if (percentage >= 70) {
    document.write("Grade: A<br>");
    document.write("Remarks: Good<br>");
}
else if (percentage >= 60) {
    document.write("Grade: B<br>");
    document.write("Remarks: You need to improve<br>");
}
else {
    document.write("Grade: Fail<br>");
    document.write("Remarks: Sorry<br>");
}

// =============>QUESTION#7<==============

var secretNumber = 6;
var guess = +prompt("Guess the secret number between 1 to 10");
if (guess === secretNumber) {
    document.write("Bingo! Correct answer<br>");
}
else if (guess === secretNumber + 1) {
    document.write("Close enough to the correct answer<br>");
}

else if (guess === secretNumber - 1) {
    document.write("Close enough to the correct answer<br>");
}

// =============>QUESTION#8<==============


var number = +prompt("Enter a number to check whether it is divisible by 3 or not");
if (number % 3 === 0) {
    document.write(number + " is divisible by 3<br>");
}
else {
    document.write(number + " is not divisible by 3<br>");
}
// =============>QUESTION#9<==============
var number = +prompt("Enter a number to check whether it is even or odd");
if (number % 2 === 0) {
    document.write(number + " is an even number<br>");
}
else {
    document.write(number + " is an odd number<br>");
}

// =============>QUESTION#10<==============

var temperature = +prompt("Enter temperature");

if (temperature > 40) {
    document.write("It is too hot outside.<br>");
}
else if (temperature > 30) {
    document.write("The Weather today is Normal.<br>");
}
else if (temperature > 20) {
    document.write("Today’s Weather is cool.<br>");
}
else if (temperature > 10) {
    document.write("OMG! Today’s weather is so Cool.<br>");
}
// =============>QUESTION#11<==============

var firstNumber = +prompt("Enter first number");
var secondNumber = +prompt("Enter second number");
var operation = prompt("Enter operation (+, -, *, /, %)");
var result;

if (operation === "+") {
    result = firstNumber + secondNumber;
}

else if (operation === "-") {
    result = firstNumber - secondNumber;
}

else if (operation === "*") {
    result = firstNumber * secondNumber;

}
else if (operation === "/") {
    result = firstNumber / secondNumber;
}
else if (operation === "%") {
    result = firstNumber % secondNumber;
}
document.write("The result of " + firstNumber + " " + operation + " " + secondNumber + " is: " + result + "<br>");
// =============>END<==============