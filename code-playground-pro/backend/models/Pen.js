const mongoose = require('mongoose');

const penSchema = mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Please add a title'],
        trim: true,
        maxlength: [100, 'Title cannot be more than 100 characters']
    },
    description: {
        type: String,
        maxlength: [500, 'Description cannot be more than 500 characters']
    },
    html: {
        type: String,
        default: ''
    },
    css: {
        type: String,
        default: ''
    },
    js: {
        type: String,
        default: ''
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    isPublic: {
        type: Boolean,
        default: true
    },
    libraries: [{
        name: String,
        url: String
    }],
    forkedFrom: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pen'
    },
    tags: [{
        type: String,
        trim: true
    }],
    stats: {
        likes: { type: Number, default: 0 },
        views: { type: Number, default: 0 }
    }
}, {
    timestamps: true
});

// Index for search
penSchema.index({ title: 'text', description: 'text', tags: 'text' });

module.exports = mongoose.model('Pen', penSchema);
