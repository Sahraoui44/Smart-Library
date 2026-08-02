class User {
  constructor(id, name) {
    if (new.target === User) {
      throw new Error("Cannot instantiate abstract class User");
    }

    this.id = id;
    this.name = name;
  }

  getUserType() {
    throw new Error("Method must be implemented");
  }

  notify(message) {
    console.log(`${this.name}: ${message}`);
  }
}

module.exports = User;