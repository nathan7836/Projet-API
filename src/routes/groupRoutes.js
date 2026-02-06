const express = require('express');
const router = express.Router();
const {
    createGroup,
    getGroups,
    getGroupById,
    updateGroup,
    deleteGroup
} = require('../controllers/groupController');

router.route('/')
    .get(getGroups)
    .post(createGroup);

router.route('/:id')
    .get(getGroupById)
    .put(updateGroup)
    .delete(deleteGroup);

module.exports = router;
