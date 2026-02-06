const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    }
});

const questionSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true
    },
    options: [optionSchema],
    // Associer l'ID utilisateur à l'ID de l'option pour suivre les votes
    votes: [{
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User'
        },
        option: {
            type: mongoose.Schema.Types.ObjectId
        }
    }]
});

const pollSchema = new mongoose.Schema({
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event',
        required: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    title: {
        type: String,
        required: true
    },
    questions: [questionSchema]
}, {
    timestamps: true
});

module.exports = mongoose.model('Poll', pollSchema);
