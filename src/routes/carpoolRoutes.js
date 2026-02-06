const express = require('express');
const router = express.Router();
const {
    createCarpool,
    getCarpools
} = require('../controllers/carpoolController');

router.route('/')
    .get(getCarpools)
    .post(createCarpool);

module.exports = router;
