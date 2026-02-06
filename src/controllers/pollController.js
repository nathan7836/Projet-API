const Poll = require('../models/Poll');

// @desc    Créer un nouveau sondage
// @route   POST /api/polls
// @access  Public
exports.createPoll = async (req, res) => {
    try {
        const poll = await Poll.create(req.body);
        res.status(201).json(poll);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtenir les sondages (peut être filtré par événement)
// @route   GET /api/polls
// @access  Public
exports.getPolls = async (req, res) => {
    try {
        const query = {};
        if (req.query.event) query.event = req.query.event;

        const polls = await Poll.find(query).populate('createdBy', 'firstName lastName');
        res.status(200).json(polls);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Voter dans un sondage
// @route   POST /api/polls/:id/vote
// @access  Public
exports.votePoll = async (req, res) => {
    try {
        const { questionId, optionId, userId } = req.body;
        const poll = await Poll.findById(req.params.id);

        if (!poll) {
            return res.status(404).json({ message: 'Poll not found' });
        }

        const question = poll.questions.id(questionId);
        if (!question) {
            return res.status(404).json({ message: 'Question not found' });
        }

        // Supprimer le vote existant de cet utilisateur pour cette question s'il existe (empêcher les votes multiples par question)
        question.votes = question.votes.filter(vote => vote.user.toString() !== userId);

        question.votes.push({ user: userId, option: optionId });
        await poll.save();

        res.status(200).json(poll);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
