const LibrarySystem = require("./LibrarySystem");
const UserFactory = require("./UserFactory");
const Book = require("./Book");

const library = LibrarySystem.getInstance();

const student = UserFactory.createUser("student", 1, "Ali");
const teacher = UserFactory.createUser("teacher", 2, "Sara");

library.addUser(student);
library.addUser(teacher);

const book1 = new Book(1, "JavaScript Basics", "John Doe");
const book2 = new Book(2, "Clean Code", "Robert C. Martin");

library.addBook(book1);
library.addBook(book2);

library.borrowBook(student, book1);
library.borrowBook(teacher, book2);

library.viewBorrowedBooks();

// Simulate overdue
library.transactions[0].overdue = true;

library.notifyOverdueUsers();

library.returnBook(book1);