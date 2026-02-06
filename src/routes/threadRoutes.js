const express = require('express');
const router = express.Router();
const {
    createThread,
    getThreads,
    getThreadById,
    addMessage
} = require('../controllers/threadController');

router.route('/')
    .get(getThreads)
    .post(createThread);

router.route('/:id')
    .get(getThreadById);

router.route('/:id/messages')
    .post(addMessage);

module.exports = router;
