class BorrowTransaction {
  constructor(user, book) {
    this.user = user;
    this.book = book;
    this.overdue = false;
  }
}

module.exports = BorrowTransaction;