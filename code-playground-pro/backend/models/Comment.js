const mongoose = require('mongoose');

const commentSchema = mongoose.Schema({
    pen: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Pen',
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    content: {
        type: String,
        required: [true, 'Please add a comment'],
        trim: true,
        maxlength: [1000, 'Comment cannot be more than 1000 characters']
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Comment', commentSchema);
