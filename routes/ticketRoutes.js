const express = require('express');
const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
  addTicketLog,
  updateTicketStatus,
  assignTicket,
} = require('../controllers/ticketController');
const { protect } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(protect);

router.route('/').get(getTickets).post(createTicket);
router.route('/:id').get(getTicketById).put(updateTicket).delete(deleteTicket);
router.post('/:id/log', addTicketLog);
router.patch('/:id/status', updateTicketStatus);
router.patch('/:id/assign', assignTicket);

module.exports = router;
