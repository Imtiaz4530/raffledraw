const ticketCollection = require("./tickets.js");
exports.getTickets = (req, res) => {
  res.status(200).json(ticketCollection.getTickets());
};

exports.createTicket = (req, res) => {
  const { price, username } = req.body;
  const ticket = ticketCollection.createTicket(price, username);
  res.status(201).json(ticket);
};

exports.createBulkTicket = (req, res) => {
  const { quantity, price, username } = req.body;
  const tickets = ticketCollection.createBulkTicket(quantity, price, username);
  res.status(201).json(tickets);
};

exports.getTicketById = (req, res) => {
  const { id } = req.params;
  const ticket = ticketCollection.getTicketById(id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });
  res.status(200).json(ticket);
};

exports.getTicketsByUsername = (req, res) => {
  const { username } = req.params;
  const tickets = ticketCollection.getTicketsByUsername(username);
  if (tickets.length === 0) {
    return res.status(404).json({ error: "Tickets not found for this user!" });
  }
  res.status(200).json(tickets);
};

exports.updateTicketById = (req, res) => {
  const { id } = req.params;
  const ticketBody = req.body;

  const ticket = ticketCollection.getTicketById(id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });

  const updatedTicket = ticketCollection.updateTicketById(id, ticketBody);
  res.status(203).json({ message: "Ticket updated by Id", updatedTicket });
};

exports.updateTicketByUsername = (req, res) => {
  const { username } = req.params;
  const ticketBody = req.body;

  const tickets = ticketCollection.getTicketsByUsername(username);
  if (tickets.length === 0) {
    return res.status(404).json({ error: "Tickets not found for this user!" });
  }

  const updatedTicket = ticketCollection.updateTicketsByUsername(
    username,
    ticketBody,
  );
  res.status(203).json({ message: "Ticket updated by Id", updatedTicket });
};

exports.deleteTicketById = (req, res) => {
  const { id } = req.params;

  const ticket = ticketCollection.getTicketById(id);
  if (!ticket) return res.status(404).json({ error: "Ticket not found" });

  const deletedTicket = ticketCollection.deleteTicketById(id);
  res.status(203).json({ message: "Ticket deleted", deletedTicket });
};

exports.deleteTicketByUsername = (req, res) => {
  const { username } = req.params;

  const tickets = ticketCollection.getTicketsByUsername(username);
  if (tickets.length === 0) {
    return res.status(404).json({ error: "Tickets not found for this user!" });
  }

  const deletedTicket = ticketCollection.deleteTicketByUsername(username);
  res.status(203).json({ message: "Ticket deleted", deletedTicket });
};

exports.draw = (req, res) => {
  const { winnerCount } = req.body;

  if (!winnerCount)
    return res.status(404).json({ error: "Please Provide Some Winner Count" });

  const winners = ticketCollection.draw(parseInt(winnerCount));

  res.status(203).json({ message: "Winners", winners });
};
