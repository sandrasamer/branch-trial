let username = "Sandra";
let age = "19";
let city = "Alexandria ";
console.log("username of student is " + username +","+ "age of student is " + age +","+ " city of student is " + city );

let x = "sandra";
let y =  19;
let z = true ;
let v ;
console.log("Type of x: " + typeof x); 
console.log("Type of y: " + typeof y);
console.log("Type of z: " + typeof z);
console.log("Type of v: " + typeof v);

let num1 = 5;
let num2 = 10;
let result = num1 + num2;
console.log("The sum is: " + result);

let s = 5;
let t = 2;
let f = s % t;
console.log("The answer is: " + f);

let n ="Welcome"
let l ="Ali"
console.log(n +""+ l);

let number = 10;
console.log("number =" + number);
number = 25; 
console.log("number =" + number);

//!alert("This is an noification!");

let p = 20;
let o = 5;
let subtraction = p - o;
console.log("Subtraction: " + subtraction);
let multiplication = p * o;
console.log("Multiplication: " + multiplication);
let division = p / 0;
console.log("Division: " + division);

let ag = 18 ;
if (ag>= 18)
    console.log("you are an adult");

let temperature = 30
if (temperature > 30) {
console.log("It's hot");
} else if (temperature >= 20 && temperature <= 30) {
console.log("The weather is nice");
 } else {
console.log("It's cold");
}

let score = 85;
if (score === 100) {
  console.log("Perfect!");
} else if (score >= 90) {
  console.log("Excellent");
} else if (score >= 75) {
  console.log("Very Good");
} else if (score >= 50) {
  console.log("Passed");
} else {
  console.log("Failed");
}


let usernacrme = "Sandra";
if (usernacrme == "") {
  console.log("Welcome, " + usernacrme);
} else {
  console.log("Please enter your name");
}


let year = 2024;
if (year % 4 === 0) {
  console.log("Leap year");
} else {
  console.log("Not a leap year");
}

let nombre = 15;
if ( nombre % 3 === 0 &&  nombre % 5 === 0) {
  console.log("FizzBuzz");
} else if (nombre % 3 === 0) {
  console.log("Fizz");
} else if (nombre % 5 === 0) {
  console.log("Buzz");
} else {
  console.log(nombre);
}

let isMember = true;
let hasCoupon = false;

if (isMember || hasCoupon) {
  console.log("You get a discount!");
} else {
  console.log("No discount available");
}

let email = "xxxxxxxxxxx";
let password = "123456";

if (email !== "" && password !== "") {
    if (password.length >= 6) {
        console.log("Login success");
    } else {
        console.log("Password is too short");
    }
} else {
    console.log("Fill all fields");
}


let hour = 16;
if (hour < 12) {
  console.log("Good morning");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon");
} else if (hour >= 18 && hour <= 21) {
  console.log("Good evening");
} else {
  console.log("Good night");
}

for (let i = 0 ; i <= 10 ; i+=2){
 console.log(i);
}


// let sum = 0;
// for (let b = 0; b <= 100; b++) {
//   sum += b;
// }
// console.log("Sum:", sum);

// let fruits = ["apple", "banana", "peach"];
// for (let c = 0; c < fruits.length; c++) {
//   console.log(fruits[c]);
// }

// let count = 0
// for (let i =1 ; i <50;i++){
//     if(i%3==0){
//         count++
//     }
// }
// console.log(count)

let rows = 5;

for (let i = 1; i <= rows; i++) {
    let line = "";
    
    for (let k = 0; k < 2 * i - 1; k++) {
        line += "*";
    }
    
    console.log(line);
}

let str = "hello";
let output = "";

for (let i = str.length - 1; i >= 0; i--) {
    output += str[i];
}

console.log(output);




let day = 3; 

switch (day) {
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid day number!");
}
let light = "yellow"; // change to "red", "yellow", or "green"

switch (light) {
    case "red":
        console.log("STOP!");
        break;
    case "yellow":
        console.log("GET READY… ");
        break;
    case "green":
        console.log("GO!");
        break;
    default:
        console.log("Invalid light color!");
}

function checkEvenOdd(number) {
    if (number % 2 === 0) {
        console.log(number + " is Even");
    } else {
        console.log(number + " is Odd");
    }
}

checkEvenOdd(7);
checkEvenOdd(10);


function multiply(a, b) {
    console.log(a * b);
}

multiply(5, 3); 
multiply(7, 2); 



function greetUser(name) {
    console.log("Welcome, " + name);
}

greetUser("Sandra");
greetUser("Alex");


function square(number) {
    return number * number;
}
console.log(square(5));



function getFullName(firstName, lastName) {
    return firstName + " " + lastName;
}
console.log(getFullName("Sandra", "Samer"));



function calculateArea(width, height) {
    return width * height;
}
console.log(calculateArea(4, 5));


function fahrenheitToCelsius(f) {
    return (f - 32) * 5 / 9;
}
console.log(fahrenheitToCelsius(68));


function minNumber(a, b) {
    return (a < b ? a:b) ;
}
console.log(minNumber(3, 7));
console.log(minNumber(10, 5));


let fruits =['apple','Banana','cherry'];
console.log(fruits[0])

fruits.push('orange');
console.log(fruits)
fruits.pop("orange");
console.log(fruits)
fruits.unshift("orange");
console.log(fruits)
fruits.shift ("orange");
console.log(fruits)

let numbers = [1, 2, 3, 4, 5];

numbers.forEach(number => console.log(number*2));


let numbe = [1, 2, 3, 4, 5];

let doubled = numbe.map(numbe => numbe * 2);
console.log(doubled);

let nombres = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter(nombres => nombres % 2 === 0);
console.log(evenNumbers);

let nu = [1, 2, 3, 4, 5];
let sum = nu.reduce((total, n) => total + n, 0);
console.log(sum); 

let colors = ["Red", "Green", "Blue", "Yellow", "Purple"];
console.log(colors[0]);
console.log(colors[colors.length - 1]);

colors[1] = "Orange";
console.log(colors);

colors.push("Pink");
colors.shift();
console.log(colors);

let numeros = [1, 2, 3, 4, 5];
numeros.forEach(num => console.log(num));

let multipliedBy3 = numbers.map(num => num * 3);
console.log(multipliedBy3);

let greaterThan10 = multipliedBy3.filter(num => num > 10);
console.log(greaterThan10);

let names = ["Sandra", "Michael", "Anna", "John", "Zara"];
names.sort();
console.log(names);


let car = {
  brand: "Toyota",
  model: "Corolla",
  start: function() {
    console.log("Car started");
  }
};
car.start();

let user = {
  name: "Sara",
  greet: function() {
    console.log(`Hello, my name is ${this.name}`);
  }
};
user.greet();

let book = { title: "The Alchemist", author: "Paulo Coelho", year: 1988 };
console.log(book.author);
console.log(book["author"]);
book.year = 1993;
console.log(book);
book.publisher = "HarperCollins";
delete book.year;
console.log(book);

let person = {
    name: "Sandra",
    greet: function() {
        console.log("Hello, my name is " + this.name);
    }
};
person.greet();
console.log(Object.keys(book));
console.log(Object.values(book));
