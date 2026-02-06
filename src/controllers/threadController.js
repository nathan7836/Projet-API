const Thread = require('../models/Thread');

// @desc    Créer un nouveau fil de discussion
// @route   POST /api/threads
// @access  Public
exports.createThread = async (req, res) => {
    try {
        const thread = await Thread.create(req.body);
        res.status(201).json(thread);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtenir tous les fils de discussion (peut être filtré par groupe ou événement)
// @route   GET /api/threads
// @access  Public
exports.getThreads = async (req, res) => {
    try {
        const query = {};
        if (req.query.group) query.group = req.query.group;
        if (req.query.event) query.event = req.query.event;

        const threads = await Thread.find(query)
            .populate('messages.sender', 'firstName lastName');
        res.status(200).json(threads);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Obtenir un fil de discussion unique
// @route   GET /api/threads/:id
// @access  Public
exports.getThreadById = async (req, res) => {
    try {
        const thread = await Thread.findById(req.params.id)
            .populate('messages.sender', 'firstName lastName');
        if (!thread) {
            return res.status(404).json({ message: 'Thread not found' });
        }
        res.status(200).json(thread);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Ajouter un message au fil de discussion
// @route   POST /api/threads/:id/messages
// @access  Public
exports.addMessage = async (req, res) => {
    try {
        const thread = await Thread.findById(req.params.id);
        if (!thread) {
            return res.status(404).json({ message: 'Thread not found' });
        }

        thread.messages.push(req.body);
        await thread.save();

        res.status(201).json(thread);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
