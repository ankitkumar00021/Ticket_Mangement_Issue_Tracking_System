const Ticket = require('../models/Ticket');
const asyncHandler = require('express-async-handler');

const validStatuses = ['Open', 'In Progress', 'Resolved', 'Closed'];

exports.createTicket = asyncHandler(async (req, res) => {
  const { title, description, priority, assignedTo } = req.body;

  if (!title || !description || !priority) {
    res.status(400);
    throw new Error('Title, description, and priority are required');
  }

  const ticket = await Ticket.create({
    title,
    description,
    priority,
    assignedTo: assignedTo || '',
    logs: [],
  });

  res.status(201).json(ticket);
});

exports.getTickets = asyncHandler(async (req, res) => {
  const filter = {};
  const { status, priority } = req.query;

  if (status && validStatuses.includes(status)) {
    filter.status = status;
  }

  if (priority && ['Low', 'Medium', 'High'].includes(priority)) {
    filter.priority = priority;
  }

  const tickets = await Ticket.find(filter).sort({ createdAt: -1 });
  res.status(200).json(tickets);
});

exports.getTicketById = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    res.status(404);
    throw new Error('Ticket not found');
  }

  res.status(200).json(ticket);
});

exports.updateTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    res.status(404);
    throw new Error('Ticket not found');
  }

  const { title, description, status, priority, assignedTo } = req.body;

  if (status && !validStatuses.includes(status)) {
    res.status(400);
    throw new Error('Status is invalid');
  }

  if (priority && !['Low', 'Medium', 'High'].includes(priority)) {
    res.status(400);
    throw new Error('Priority is invalid');
  }

  ticket.title = title || ticket.title;
  ticket.description = description || ticket.description;
  ticket.priority = priority || ticket.priority;
  ticket.assignedTo = assignedTo !== undefined ? assignedTo : ticket.assignedTo;
  ticket.status = status || ticket.status;

  const updatedTicket = await ticket.save();
  res.status(200).json(updatedTicket);
});

exports.deleteTicket = asyncHandler(async (req, res) => {
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    res.status(404);
    throw new Error('Ticket not found');
  }

  await ticket.deleteOne();
  res.status(200).json({ message: 'Ticket deleted successfully' });
});

exports.addTicketLog = asyncHandler(async (req, res) => {
  const { message } = req.body;
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    res.status(404);
    throw new Error('Ticket not found');
  }

  if (!message) {
    res.status(400);
    throw new Error('Log message is required');
  }

  ticket.logs.push({ message });
  const updatedTicket = await ticket.save();

  res.status(201).json(updatedTicket);
});

exports.updateTicketStatus = asyncHandler(async (req, res) => {
  const { status } = req.body;
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    res.status(404);
    throw new Error('Ticket not found');
  }

  if (!status || !validStatuses.includes(status)) {
    res.status(400);
    throw new Error('Valid status is required');
  }

  const transitions = {
    Open: ['In Progress'],
    'In Progress': ['Resolved'],
    Resolved: ['Closed'],
    Closed: [],
  };

  const allowedNext = transitions[ticket.status] || [];
  if (ticket.status !== status && !allowedNext.includes(status)) {
    res.status(400);
    throw new Error(`Status may only transition from ${ticket.status} to ${allowedNext.join(', ') || 'none'}`);
  }

  ticket.status = status;
  ticket.logs.push({ message: `Status changed to ${status}` });

  const updatedTicket = await ticket.save();
  res.status(200).json(updatedTicket);
});

exports.assignTicket = asyncHandler(async (req, res) => {
  const { assignedTo } = req.body;
  const ticket = await Ticket.findById(req.params.id);

  if (!ticket) {
    res.status(404);
    throw new Error('Ticket not found');
  }

  if (!assignedTo) {
    res.status(400);
    throw new Error('assignedTo field is required');
  }

  ticket.assignedTo = assignedTo;
  ticket.logs.push({ message: `Assigned to ${assignedTo}` });

  const updatedTicket = await ticket.save();
  res.status(200).json(updatedTicket);
});
