// MAP TO NAMES
let john = { name: "John", age: 25 };
let pete = { name: "Pete", age: 30 };
let mary = { name: "Mary", age: 28 };

let users = [ john, pete, mary ];
// conversione in array di nomi
let names = [];
for(i in users){
    names.push(users[i].name);
}
// oppure
let names2 = users.map(item => item.name);
console.log(names);
console.log(names2);

// MAP TO OBJ

let john2 = { name: "John", surname: "Smith", id: 1 };
let pete2 = { name: "Pete", surname: "Hunt", id: 2 };
let mary2 = { name: "Mary", surname: "Key", id: 3 };

let users2 = [ john2, pete2, mary2 ];

let usersMapped2 = users2.map(user2 => ({
  id: user2.id,
  fullName: `${user2.name} ${user2.surname}`
}));

console.log(JSON.stringify(usersMapped2, null, 2));

// SORT BY AGE
function sortByAge(arr){
  arr.sort(function(a,b) {
    return a.age - b.age
  })
}

let arr = [pete, john, mary];
console.log(JSON.stringify(arr, null))
sortByAge(arr);
console.log(JSON.stringify(arr, null));

// GET AVERAGE AGE
function getAverageAge(arr){
  let sum = 0;
  arr.forEach(element => {
    sum += element.age;
  });
  let average = sum / arr.length;
  return average;
}

console.log(getAverageAge(users));

// CREATE KEYED OBJECT FROM ARRAY
function groupbyId(arr){
  let result = {};
  for(let i = 0; i < arr.length; i++){
    const person = arr[i];
    result[person.id] = person;
  }
  return result;
}

// o con reduce

function groupbyIdReduce(arr){
  const objFromArr =  arr.reduce((acc, curr) => {
    acc[curr.id] = curr;
    return acc;
  }, {});
  return objFromArr;
}

let userKeyed = [
  {id: 'john', name: "John Smith", age: 20},
  {id: 'ann', name: "Ann Smith", age: 24},
  {id: 'pete', name: "Pete Peterson", age: 31},
];

console.log('Create keyed obj from arr');
console.log(JSON.stringify(groupbyId(userKeyed), null));
console.log('Create keyed obj from array (reduce): ');
console.log(JSON.stringify(groupbyIdReduce(userKeyed), null));