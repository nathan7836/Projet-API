const express = require('express');
const router = express.Router();
const {
    createPoll,
    getPolls,
    votePoll
} = require('../controllers/pollController');

router.route('/')
    .get(getPolls)
    .post(createPoll);

router.route('/:id/vote')
    .post(votePoll);

module.exports = router;
