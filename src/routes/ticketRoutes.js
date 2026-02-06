const express = require('express');
const router = express.Router();
const {
    createTicketConfig,
    getTicketConfig,
    purchaseTicket
} = require('../controllers/ticketController');

router.route('/config')
    .post(createTicketConfig);

router.route('/config/:eventId')
    .get(getTicketConfig);

router.route('/purchase')
    .post(purchaseTicket);

module.exports = router;
