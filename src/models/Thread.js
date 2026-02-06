const mongoose = require('mongoose');

const messageSchema = new mongoose.Schema({
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    content: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

const threadSchema = new mongoose.Schema({
    group: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Group'
    },
    event: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Event'
    },
    messages: [messageSchema]
}, {
    timestamps: true
});

// Middleware pour s'assurer qu'un fil est lié soit à un groupe, soit à un événement, mais pas aux deux
threadSchema.pre('save', async function () {
    if ((this.group && this.event) || (!this.group && !this.event)) {
        throw new Error('Thread must be associated with either a Group or an Event, but not both.');
    }
});

module.exports = mongoose.model('Thread', threadSchema);
