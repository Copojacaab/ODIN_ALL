/* -----------------------------------------------
                SCOPE
   ----------------------------------------------                */

let globalAge = 23; //global variable

function printAge(age){
    var varAge = 34; //function scoped

    // new block
    if(age > 0){
        const constAge = age*2; // block scoped
        console.log(constAge);
    }

    // ERROR: accesso a block scope da function scope
    // console.log(constAge);
}
printAge(globalAge);
// ERROR: accesso a function scope da global scope
console.log(varAge);

/* -----------------------------------------------
                RETURNING FUNCTIONS
   ---------------------------------------------- */

function makeAdding(firstNumber){
    
    const first = firstNumber;
    return function resulting (secondNumber) {
        // second ha scope nella funzione resulting
        const second = secondNumber;
        return first + second;
    }
}

const add5 = makeAdding(5); // first = 5
console.log(add5(2)); // second = 2 -> 7

/* -----------------------------------------------
                FUNCTION FACTORY
   ---------------------------------------------- */
// Vantaggio principale: non usare il this e il new per la costruzione

// Constructor
const User = function(name) {
    this.name = name;
    this.discordName = "@" + name;
}
// refactor into a factory
function createUser(name){
    const discordName = "@" + name;
    return { name, discordName };
}

// factory usage: private variables
function createUser2(name){
    const discordName = "@" + name;

    let reputation = 0; //private variable 
    // getter
    const getReputation = () => reputation;
    const giveReputation = () => reputation++;
    // non restituisco la variabile privata, l'unico modo per usare e' tramite i metodi
    return { name, discordName, getReputation, giveReputation };
}

const josh = createUser2("Josh");
console.log(josh.getReputation());
josh.giveReputation();
console.log(josh.getReputation());

/* -----------------------------------------------
                COMPOSITION
    ---------------------------------------------- */

// due modi: via destrutturazione (manuale) o via Object.assign 

// (manuale) destrutturazione
function createPlayer (name, level){
    // 1. chiamo la factory "User" e scompatto l'oggetto per prendere quello che mi serve
    const { getReputation, giveReputation } = createUser2(name);

    // 2. creo la nuova funzionalita
    const increaseLevel = () => level++;

    // 3. costruisco il nuovo oggetto a mano
    return { name, getReputation, giveReputation, increaseLevel };
}

// (automatica) Object.assign
function createPlayer2 (name, level){
    // 1. chiamo la factory e prendo tutto l'oggetto
    const user = createUser(name);
    
    // 2. creo le nuove funzionalita;
    const increaseLevel = () => level++;

    // 3. faccio la fusione:
    // - prende un vassoio vuoto: {}
    // - ci copia tutte le proprieta di user
    // - ci copia tutte le proprieta di player
    return Object.assign({}, user, { increaseLevel });
}