const { TicketConfig, TicketPurchase } = require('../models/Ticket');

// @desc    Créer la configuration des billets pour un événement
// @route   POST /api/tickets/config
// @access  Public
exports.createTicketConfig = async (req, res) => {
    try {
        const ticketConfig = await TicketConfig.create(req.body);
        res.status(201).json(ticketConfig);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtenir la configuration des billets pour un événement
// @route   GET /api/tickets/config/:eventId
// @access  Public
exports.getTicketConfig = async (req, res) => {
    try {
        const ticketConfig = await TicketConfig.findOne({ event: req.params.eventId });
        if (!ticketConfig) {
            return res.status(404).json({ message: 'Ticket config not found' });
        }
        res.status(200).json(ticketConfig);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Acheter un billet
// @route   POST /api/tickets/purchase
// @access  Public
exports.purchaseTicket = async (req, res) => {
    try {
        const { eventId, ticketTypeId, purchaserId, userDetails } = req.body;

        // 1. Vérifier la disponibilité
        const ticketConfig = await TicketConfig.findOne({ event: eventId });
        if (!ticketConfig) {
            return res.status(404).json({ message: 'Ticket config not found' });
        }

        const ticketType = ticketConfig.ticketTypes.id(ticketTypeId);
        if (!ticketType) {
            return res.status(404).json({ message: 'Ticket type not found' });
        }

        if (ticketType.quantitySold >= ticketType.quantityAvailable) {
            return res.status(400).json({ message: 'Sold out' });
        }

        // 2. Créer l'enregistrement d'achat
        const purchaseData = {
            event: eventId,
            ticketType: ticketTypeId,
            purchaser: purchaserId,
            ...userDetails
        };

        const purchase = await TicketPurchase.create(purchaseData);

        // 3. Mettre à jour le nombre de ventes
        ticketType.quantitySold += 1;
        await ticketConfig.save();

        res.status(201).json(purchase);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
