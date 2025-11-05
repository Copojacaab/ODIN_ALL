// 1. Translate border-left-width to borderLeftWidth
// Scrivere una funzione che elimini i trattini dalle stringhe
function camelize(string){
    // prendo l'indice del dash
    let stringToArray = string.split('');
    let indexOfDash = stringToArray.indexOf('-');
    // elimino e sostituisco con uppercase
    stringToArray.splice(indexOfDash, 1);
    stringToArray[indexOfDash] = stringToArray[indexOfDash].toUpperCase();
    return stringToArray.join('');
}

// 2. Filter range
// una funzione che ha come parametri l'array, min e max. deve prendere e mettere
// in un nuovo array tutti gli elmenti .= a e ,= b
function filterRange(arr, min, max){
    // per gli elementi maggiori e uguali di a
    let newArray = arr.filter(num => num >= min && num <= max);
    console.log('Old array: ' + arr);
    console.log('New array: ' + newArray);
    return newArray;
}


// 3. Filter range in place
// funzione che prende un array e due valori, rimuove tutti gli elementi compresi
// tra i due valori dall'array\
function filterRangeInPlace(arr, min, max){
    for(let i = arr.length - 1; i >= 0; i--){
        let currentVal = arr[i];
        if (currentVal <= min || currentVal >= max){
            arr.splice(i, 1);
        }
    }
    console.log(arr);
    return arr;
}

// 4. Sort in decreasing order
function sortDecreasingOrder(arr){
    arr.sort(function(a, b){
        return b-a;
    });
    console.log(arr);
}


// 4. Shuffle an array
function shuffle(arr){
    for(let i = arr.length-1; i >= 0; i--){
        let j = Math.floor(Math.random() * i+1);
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// 5 Filter unique array member
// crea una funzione che restituisca un array con un un'unica apparizione
// di ogni elemento unico dell'array originario
function unique(arr){
    let newArray = [];
    for(let i = 0; i < arr.length; i++){
        let currentVal = arr[i];
        if(newArray.includes(currentVal)){
            continue;
        }
        newArray.push(currentVal);
    }
    return newArray;
}

console.log(unique([1,2,2,3,4,5, 5]));