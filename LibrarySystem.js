const BorrowTransaction = require("./BorrowTransaction");

class LibrarySystem {
  constructor() {
    if (LibrarySystem.instance) {
      return LibrarySystem.instance;
    }

    this.users = [];
    this.books = [];
    this.transactions = [];

    LibrarySystem.instance = this;
  }

  static getInstance() {
    if (!LibrarySystem.instance) {
      LibrarySystem.instance = new LibrarySystem();
    }

    return LibrarySystem.instance;
  }

  addUser(user) {
    this.users.push(user);
  }

  addBook(book) {
    this.books.push(book);
  }

  borrowBook(user, book) {
    if (book.borrowed) {
      console.log("Book already borrowed.");
      return;
    }

    book.borrowed = true;

    const transaction = new BorrowTransaction(user, book);

    this.transactions.push(transaction);

    console.log(`${user.name} borrowed "${book.title}"`);
  }

  returnBook(book) {
    book.borrowed = false;
    console.log(`"${book.title}" returned`);
  }

  viewBorrowedBooks() {
    console.log("\nBorrowed Books");

    this.transactions.forEach((t) => {
      if (t.book.borrowed) {
        console.log(`${t.user.name} -> ${t.book.title}`);
      }
    });
  }

  notifyOverdueUsers() {
    console.log("\nOverdue Notifications");

    this.transactions.forEach((t) => {
      if (t.overdue) {
        t.user.notify(`Please return "${t.book.title}"`);
      }
    });
  }
}

module.exports = LibrarySystem;