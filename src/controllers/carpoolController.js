const Carpool = require('../models/Carpool');

// @desc    Proposer un covoiturage
// @route   POST /api/carpools
// @access  Public
exports.createCarpool = async (req, res) => {
    try {
        const carpool = await Carpool.create(req.body);
        res.status(201).json(carpool);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtenir les covoiturages (peut être filtré par événement)
// @route   GET /api/carpools
// @access  Public
exports.getCarpools = async (req, res) => {
    try {
        const query = {};
        if (req.query.event) query.event = req.query.event;

        const carpools = await Carpool.find(query).populate('driver', 'firstName lastName');
        res.status(200).json(carpools);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
