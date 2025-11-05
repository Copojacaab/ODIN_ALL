// COLLEGAMENTO AGLI ELEMENT HTML
// const perché questi elementi non devono cambiare mai
const limitInput = document.getElementById('limitInput');
const generateButton = document.getElementById('generateButton');
const resultList = document.getElementById('resultList')

// GESTIONE DELL"EVENTO
// il codice si attiva solamente quando l'utente clicca il bottone genera
generateButton.addEventListener('click', () => {
    // VALIDAZIONE DELL'INPUT
    // prendo il valore in input e lo converto in intero
    const limit = parseInt(limitInput.value, 10);

    // controllo se l'input non é un numero (isNan) o se é minore/uguale a 0
    if(isNaN(limit) || limit <= 0){
        alert('Per favore inserisci un numero intero valido e positivo');
        return;
    }

    // PREPARAZIONE DELL'OUTPUT
    // svuoto la lista dagli eventuali risultati precedenti
    resultList.innerHTML = '';

    // LOGICA FIZZBUZZ
    for(let step = 1; step <= limit; step++){
        // creo un elemento li (lista)
        const listItem = document.createElement('li');
        let content = '';
        let cssClass = '';

        // controllo prima il caso piú specifico
        if(step % 15 === 0){
            content = 'FizzBuzz';
            cssClass = 'fizzbuzz';
        }else if (step % 3 === 0){
            content = 'Fizz';
            cssClass = 'fizz';
        }else if (step % 5 === 0){
            content = 'Buzz';
            cssClass = 'buzz';
        }else {
            content = step;
        }

        // imposto il testo della lista
        listItem.textContent = content;
        // aggiungo la classe css se non esiste
        if(cssClass){
            listItem.classList.add(cssClass);
        }
        // aggiungo l'elemento alla nostra lista ul
        resultList.appendChild(listItem);
    }
})
