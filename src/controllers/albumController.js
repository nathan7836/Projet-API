const Album = require('../models/Album');

// @desc    Créer un nouvel album
// @route   POST /api/albums
// @access  Public
exports.createAlbum = async (req, res) => {
    try {
        const album = await Album.create(req.body);
        res.status(201).json(album);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// @desc    Obtenir les albums (peut être filtré par événement)
// @route   GET /api/albums
// @access  Public
exports.getAlbums = async (req, res) => {
    try {
        const query = {};
        if (req.query.event) query.event = req.query.event;

        const albums = await Album.find(query);
        res.status(200).json(albums);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Obtenir un album unique
// @route   GET /api/albums/:id
// @access  Public
exports.getAlbumById = async (req, res) => {
    try {
        const album = await Album.findById(req.params.id)
            .populate('photos.uploadedBy', 'firstName lastName')
            .populate('photos.comments.user', 'firstName lastName');
        if (!album) {
            return res.status(404).json({ message: 'Album not found' });
        }
        res.status(200).json(album);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// @desc    Ajouter une photo à l'album
// @route   POST /api/albums/:id/photos
// @access  Public
exports.addPhoto = async (req, res) => {
    try {
        const album = await Album.findById(req.params.id);
        if (!album) {
            return res.status(404).json({ message: 'Album not found' });
        }

        album.photos.push(req.body);
        await album.save();

        res.status(201).json(album);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};
