const mongoose = require('mongoose');

// Définir les types de billets (créés par l'organisateur)
const ticketTypeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    quantityAvailable: {
        type: Number,
        required: true
    },
    quantitySold: {
        type: Number,
        default: 0
    }
});

// Modèle principal de billet (représentant un ensemble défini de billets pour un événement)
const ticketConfigSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    ticketTypes: [ticketTypeSchema]
});

// Utiliser un modèle séparé pour les billets achetés/commandes
const ticketPurchaseSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    ticketType: {
        type: mongoose.Schema.Types.ObjectId, // Se connecte au sous-document spécifique dans ticketConfig
        required: true
    },
    purchaser: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
        // Optionnel si on veut autoriser l'achat invité, mais la spec dit "Personne extérieure peut obtenir 1 seul billet"
    },
    // Détails de l'invité si nécessaire
    firstName: String,
    lastName: String,
    address: String,
    purchaseDate: {
        type: Date,
        default: Date.now
    }
});

const TicketConfig = mongoose.model('TicketConfig', ticketConfigSchema);
const TicketPurchase = mongoose.model('TicketPurchase', ticketPurchaseSchema);

module.exports = { TicketConfig, TicketPurchase };
