const Ticket = require("./Ticket.js");
const { readFile, writeFile } = require("./utils.js");

const tickets = Symbol("tickets");
class TicketCollection {
  constructor() {
    (async function () {
      this[tickets] = await readFile();
    }).call(this);
  }

  createTicket(price, username) {
    const ticket = new Ticket(price, username);
    this[tickets].push(ticket);
    writeFile(this[tickets]);
    return ticket;
  }

  createBulkTicket(quantity, price, username) {
    let results = [];
    for (let i = 0; i < quantity; i++) {
      const ticket = this.createTicket(price, username);
      results.push(ticket);
    }
    writeFile(this[tickets]);
    return results;
  }

  getTickets() {
    return this[tickets];
  }

  getTicketById(id) {
    return this[tickets].find((ticket) => ticket.id === id);
  }

  getTicketsByUsername(username) {
    return this[tickets].filter((ticket) => ticket.username === username);
  }

  updateTicketById(id, ticketBody) {
    const ticket = this.getTicketById(id);

    ticket.username = ticketBody.username ?? ticket.username;
    ticket.price = ticketBody.price ?? ticket.price;

    writeFile(this[tickets]);

    return ticket;
  }

  updateTicketsByUsername(username, ticketBody) {
    const userTickets = this.getTicketsByUsername(username);

    const updatedTickets = userTickets.map((item) => {
      return this.updateTicketById(ticketBody.id, ticketBody);
    });

    writeFile(this[tickets]);
    return userTickets;
  }

  deleteTicketById(id) {
    const deletedTicketIndex = this[tickets].findIndex(
      (item) => item.id === id,
    );

    if (index === -1) {
      return false;
    }

    this[tickets].splice(deletedTicketIndex, 1);

    writeFile(this[tickets]);
    return true;
  }

  deleteTicketByUsername(username) {
    const deletedTicket = this[tickets].filter(
      (item) => item.username !== username,
    );

    this[tickets] = [...deletedTicket];
    writeFile(this[tickets]);
    return true;
  }

  draw(winnerCount) {
    let winnerIndexes = new Array(winnerCount);

    let winnerIndex = 0;

    while (winnerCount > winnerIndex) {
      const ticketIndex = Math.floor(Math.random() * this[tickets].length);
      if (!winnerIndexes.includes(ticketIndex)) {
        winnerIndexes[winnerIndex++] = ticketIndex;
        continue;
      }
    }
    const winners = winnerIndexes.map((item) => this[tickets][item]);
    return winners;
  }
}

const ticketCollection = new TicketCollection();
module.exports = ticketCollection;
