/*
//1
let num = parseInt(prompt("Enter a number: "))
if(num > 0){
    alert("Your number positive:" + num)
}
else{
    alert("Your number is negative: " + num)
}
//2
let age = parseInt(prompt("Enter your age:"))
if (age > 0 && age < 120){
    alert("Your age is verricted")
}
else{
    alert("wow, are you sure ?")
}

//3
let number = parseInt(prompt("Enter your number"))
let result;
if(number > 0){
    alert("Module" + number + "=" + number )
}
else{
    result = number * -1;
    alert("Module" + number + "=" + result)
}

//4
let hour = parseInt(prompt("Enter your hour:"))
let min = parseInt(prompt("Enter your min:"))
let sec = parseInt(prompt("Enter your sec:"))
if (hour <= 24 && hour >=0){
    alert("Your hour is correct")
}   
else if (min <= 60 && min >=0){
    alert("Your min is correct")
}
else if (sec <= 60 && sec >=0){
    alert("Your min is correct")
}
else{
    alert("wow, are you sure ?")
}

//5
let x = parseInt(prompt("Enter your x"))
let y = parseInt(prompt("Enter your y"))
if(x > 0 && y > 0){
    alert("1")
}
else if (x < 0 && y > 0){
    alert("2")
}
else if (x < 0 && y < 0){
    alert("3")
}
else if (x > 0 && y < 0){
    alert("4")
}

//switch
//1
let choise = (prompt("Enter a number of month: "))
    switch(choise){
        case"1":
        alert("January")
        break;
        case"2":
        alert("February")
        break;
        case"3":
        alert("March")
        break;
        case"4":
        alert("April")
        break;
        case"5":
        alert("May")
        break;
        case"6":
        alert("June")
        break;
        case"7":
        alert("July")
        break;
        case"8":
        alert("August")
        break;
        case"9":
        alert("September")
        break;
        case"10":
        alert("October")
        break;
        case"11":
        alert("November")
        break;
        case"12":
        alert("December")
        break;
        default:
        alert("Error")
    }
*/  
//1
let num1 = parseInt(prompt("Enter a first number: "));
let num2 = parseInt(prompt("Enter a second number: "));

if (num1 > num2) {
    alert("First number bigger");
}
else if (num1 < num2) {
    alert("Second number bigger");
}
else {
    alert("They are equal");
}
//2
let number1 = parseInt(prompt("Enter a number: "))
if(number1 % 5 == 0){
    alert("Kratne 5")
}
else{
    alert("ne krante 5")
}

//3

let planet = String(prompt("Enter yout planet: "))
if(planet === "Earth" || planet === "earth"){
    alert("Hello human!")
}
else{
    alert("Hello alein !")
}


