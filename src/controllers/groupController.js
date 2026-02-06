const Group = require('../models/Group');

// @desc    Créer un nouveau groupe
// @route   POST /api/groups
// @access  Public
exports.createGroup = async (req, res) => {
    try {
        const group = await Group.create(req.body);
        res.status(201).json(group);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtenir tous les groupes
// @route   GET /api/groups
// @access  Public
exports.getGroups = async (req, res) => {
    try {
        const groups = await Group.find().populate('admins members', 'firstName lastName');
        res.status(200).json(groups);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Obtenir un groupe unique
// @route   GET /api/groups/:id
// @access  Public
exports.getGroupById = async (req, res) => {
    try {
        const group = await Group.findById(req.params.id).populate('admins members', 'firstName lastName');
        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }
        res.status(200).json(group);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Mettre à jour le groupe
// @route   PUT /api/groups/:id
// @access  Public
exports.updateGroup = async (req, res) => {
    try {
        const group = await Group.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });
        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }
        res.status(200).json(group);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Supprimer le groupe
// @route   DELETE /api/groups/:id
// @access  Public
exports.deleteGroup = async (req, res) => {
    try {
        const group = await Group.findByIdAndDelete(req.params.id);
        if (!group) {
            return res.status(404).json({ message: 'Group not found' });
        }
        res.status(200).json({ message: 'Group deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
