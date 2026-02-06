const express = require('express');
const router = express.Router();
const {
    addItem,
    getItems
} = require('../controllers/shoppingController');

router.route('/')
    .get(getItems)
    .post(addItem);

module.exports = router;
