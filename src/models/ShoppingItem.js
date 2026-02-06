const mongoose = require('mongoose');

const shoppingItemSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    arrivalTime: {
        type: String, // Ou Date, mais "Une heure d'arrivée" suggère peut-être juste une chaîne d'heure comme "20:00"
        required: true
    }
}, {
    timestamps: true
});

// Assurer l'unicité par événement selon la spécification : "Chaque chose apporté doit être unique par événement"
// Cependant, deux personnes apportant des "Chips" pourraient être autorisées dans la vie réelle, mais la spécification dit "unique".
// Supposons que le nom doit être unique pour l'événement.
shoppingItemSchema.index({ event: 1, name: 1 }, { unique: true });

module.exports = mongoose.model('ShoppingItem', shoppingItemSchema);
