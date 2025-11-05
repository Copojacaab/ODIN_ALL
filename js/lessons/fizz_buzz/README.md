# Fizz Buzz

## Problem

Write a program that takes a user’s input and prints the numbers from one to the number the user entered. However, for multiples of three print Fizz instead of the number and for the multiples of five print Buzz. For numbers which are multiples of both three and five print FizzBuzz.

### Capire il problema

L'utente inserisce un numero intero da tastiera, il programma deve stampare i numeri da 1 fino a quello inserito dall'utente con due eccezioni:

1. Se il numero é multiplo di 3 allora il programma stampa "Fizz"
2. Se il numero é multiplo di 5 allora il programma stampa "Buzz"
3. Se il numero é sia multiplo di 3 che di 5 allora il programma stampa "FizzBuzz"

### Planning

1. User Face? non ci serve un user face in quanto il nostro programma é un programma da console browser
2. Quali input avrá il nostro programma? il nostro programma ha un unico input (il numero limite) e viene inserito dall'utente
3. Quale é l'output desiderato? l'output desiderato é la lista dei numeri da 1 a quello inserito dal nostro utente, se il numero che dobbiamo stampare é multiplo di 3 allora stampiamo "Fizz", se é multiplo di 5 stampiamo "Buzz" e se valgono entrambe le proprietá stampiamo "FizzBuzz"
4. Quali sono gli step necessari per passare dall'input all'output desiderato?
    Preso l'input dall'utente il programma deve leggere l'input, contare fino al numero limite. Per ogni numero che incontra deve controllare se é multiplo di 3 e di 5, se é multiplo di 3 allora stampa "Fizz" al posto del numero, se é multiplo di 5 allora stamp "Buzz" al posto del numero, se é sia multiplo di 3 che di 5 allora stampa "FizzBuzz" al posto del numero. Una volta raggiunto il numero in input il programma si ferma.

### Pseudocodice

quando l'utente inserisce un numero
loop da 1 fino al numero utente
if numero attuale diviso 3 == 0 allora stampa Fizz
if numero attuale diviso 5 == 0 allora stampa Buzz
else stampa il numero.

### Divide and Conquer

Prompt utente
Loop da 1 a numero utente
controllo divisibilitá 3 e stampa fizz
controllo divisibilitá 5 e stamp buzz
altrimenti stampa numero

