const express = require('express');
const router = express.Router();
const {
    createAlbum,
    getAlbums,
    getAlbumById,
    addPhoto
} = require('../controllers/albumController');

router.route('/')
    .get(getAlbums)
    .post(createAlbum);

router.route('/:id')
    .get(getAlbumById);

router.route('/:id/photos')
    .post(addPhoto);

module.exports = router;
