const mongoose = require('mongoose');

const carpoolSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    driver: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    departureLocation: {
        type: String,
        required: true
    },
    departureTime: {
        type: Date,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    seatsAvailable: {
        type: Number,
        required: true
    },
    maxDetourTime: { // "Temps maximum d'écart"
        type: String, // ex: "30min"
        required: true
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Carpool', carpoolSchema);
