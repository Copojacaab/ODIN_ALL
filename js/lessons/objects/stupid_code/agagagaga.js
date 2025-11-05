// example one
const playerOneName = "tim";
const playerOneMarker = "X";
const playerTwoName = "jim";
const playerTwoMarker = "O";

// example two
const playerOne = {
    name: "tim",
    marker: "X"
};
const playerTwo = {
    name: "jim",
    marker: "O"
}

// obj constructor example
function Player(name, marker){
    this.name = name;
    this.marker = marker;
    this.sayName = function(){
        console.log("[Costruttore con funzione] sayname() restituisce: ", this.name);
    }
}

const playerOneObj = new Player("tim", "X");
console.log("[Costruttore Base] playerOne.name: ", playerOneObj.name);

Object.getPrototypeOf(playerOneObj) === Player.prototype; // true
// function in obj constructor examle

const playerGreetingObj = new Player("tim", "X");
playerGreetingObj.sayName();


// obj prototype function example
// prorotype utile per due motivi:
// 1. risparmio di memoria: la funzione non viene create per ogni istanza dell'oggetto
Player.prototype.sayhello = function(){
    console.log("[Prototype] sayhello(): Hi, i'm a player");
}

playerOneObj.sayhello();

// uso di protype per estendere classi
function Person(name){
    this.name = name;
}

Person.prototype.sayName = function(){
    console.log("Hi, my name is " + this.name);
}

function Employee(name, jobTitle){
    this.name = name;
    this.jobTitle = jobTitle;
}

Employee.prototype.sayJobTitle = function(){
    console.log("My job title is " + this.jobTitle);
}

Object.getPrototypeOf(Employee.prototype);
// adesso faccio ereditare gli oggetti Employee da Person
Object.setPrototypeOf(Employee.prototype, Person.prototype);
Object.getPrototypeOf(Employee.prototype); // adesso Employee.prototype eredita da Person.prototype

const employee1 = new Employee("Alice", "Developer");
employee1.sayName(); //funziona grazie all'ereditarieta'
employee1.sayJobTitle(); //funziona normalmente


