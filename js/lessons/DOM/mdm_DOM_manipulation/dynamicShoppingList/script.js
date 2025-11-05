const ul = document.querySelector("ul");
const input = document.querySelector("input");
const button = document.querySelector("button");

function addItem(){
    let value = input.value;
    console.log(value);
    // per svuotare la casella di testo
    input.value = "";
    const listItem = document.createElement("li");
    listItem.id = "list_item";
    const span = document.createElement("span");
    const buttonDelete = document.createElement("button");

    listItem.appendChild(span);
    listItem.appendChild(buttonDelete);

    // aggiungo l'elemento alla lista
    span.textContent = value;
    buttonDelete.textContent = "delete";

    ul.appendChild(listItem);

    // event listener per il tasto delete
    buttonDelete.addEventListener("click", () =>{
        listItem.remove();
        input.focus();
    });
}

button.addEventListener("click", addItem);

