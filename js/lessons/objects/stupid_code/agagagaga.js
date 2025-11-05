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
}

const playerOneObj = new Player("tim", "X");
console.log("[Costruttore Base] playerOne.name: ", playerOneObj.name);

// function in obj constructor examle
function PlayerGreeting(name, marker){
    this.name = name;
    this.marker = marker;
    this.sayName = function(){
        console.log("[Costruttore con funzione] sayname() restituisce: ", this.name);
    }
}

const playerGreetingObj = new PlayerGreeting("tim", "X");
playerGreetingObj.sayName();
