const ShoppingItem = require('../models/ShoppingItem');

// @desc    Ajouter un article à la liste de courses
// @route   POST /api/shopping
// @access  Public
exports.addItem = async (req, res) => {
    try {
        const item = await ShoppingItem.create(req.body);
        res.status(201).json(item);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtenir les articles de la liste de courses (peut être filtré par événement)
// @route   GET /api/shopping
// @access  Public
exports.getItems = async (req, res) => {
    try {
        const query = {};
        if (req.query.event) query.event = req.query.event;

        const items = await ShoppingItem.find(query).populate('user', 'firstName lastName');
        res.status(200).json(items);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
