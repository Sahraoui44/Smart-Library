class Book {
  constructor(id, title, author) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.borrowed = false;
  }
}

module.exports = Book;