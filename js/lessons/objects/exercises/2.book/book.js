/*
    Write a constructor for making "Book" obj: title, author, pages, read or not, function to info
*/

function Book(title, author, pages, read){
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;

    this.info = function(){
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? 'read' : 'not read yet'}`;
    }
}


const book1 = new Book('The Hobbit', 'J.R.R. Tolkien', 310, true);
console.log(book1.info());