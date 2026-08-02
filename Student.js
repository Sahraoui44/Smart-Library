const User = require("./User");

class Student extends User {
  constructor(id, name) {
    super(id, name);
  }

  getUserType() {
    return "Student";
  }
}

module.exports = Student;