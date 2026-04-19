const router = require("express").Router();

const {
  getTickets,
  createTicket,
  createBulkTicket,
  getTicketById,
  getTicketsByUsername,
  updateTicketById,
  updateTicketByUsername,
  deleteTicketById,
  deleteTicketByUsername,
  draw,
} = require("./controller.js");

router.route("/").get(getTickets).post(createTicket);

router
  .route("/t/:id")
  .get(getTicketById)
  .put(updateTicketById)
  .delete(deleteTicketById);

router
  .route("/u/:username")
  .get(getTicketsByUsername)
  .put(updateTicketByUsername)
  .delete(deleteTicketByUsername);

router.post("/bulk", createBulkTicket);

router.post("/draw", draw);

module.exports = router;
