const User = require("./User");

class Teacher extends User {
  constructor(id, name) {
    super(id, name);
  }

  getUserType() {
    return "Teacher";
  }
}

module.exports = Teacher;