const shortid = require("shortid");

class Ticket {
  constructor(price, username) {
    this.username = username;
    this.price = price;
    this.id = shortid.generate();
    this.createAt = Date.now();
  }
}

module.exports = Ticket;
