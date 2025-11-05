// Hello object
const user = {};
user['name'] = 'John';
user['surname'] = 'Smith';
user.name = 'Pete';
console.log(user.name);
delete user.name;
console.log(user.name);

// Check for emptiness
const emptyobj = {};
function isEmpty(objectToCheck){
    if (Object.keys(objectToCheck).length === 0){
        return true;
    }
    return false;
}

console.log(isEmpty(emptyobj));

// Sum obj properties
function sumSalaries (team){
    let sum = 0;
    if(isEmpty(team)){
        return sum;
    }

    for(let salary of Object.values(salaries)){
        sum += salary;
    }
    return sum;
}

let salaries = {
  John: 100,
  Ann: 160,
  Pete: 130
}

const sum = sumSalaries(salaries);
console.log(sum);

// Multiply numeric property values by 2
function multiplyNUmeric(obj){
    if(isEmpty(obj)){
        console.log("oggetto vuoto");
        return;
    }

    for(property in obj){
        if(typeof(obj[property]) === 'number'){
            obj[property] = obj[property] * 2;
        }
    }
}

let menu = {
  width: 200,
  height: 300,
  title: "My menu"
};

multiplyNUmeric(menu);

console.log(menu);