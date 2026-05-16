const User = require('../models/User');

class UserRepository {
    async findById(id) {
        return await User.findById(id).select('-password');
    }

    async findByEmail(email) {
        return await User.findOne({ email }).select('+password');
    }

    async findByUsername(username) {
        return await User.findOne({ username });
    }

    async create(userData) {
        return await User.create(userData);
    }

    async update(id, updateData) {
        return await User.findByIdAndUpdate(id, updateData, { new: true, runValidators: true }).select('-password');
    }

    async addLikedPen(userId, penId) {
        return await User.findByIdAndUpdate(userId, { $addToSet: { likedPens: penId } }, { new: true });
    }

    async removeLikedPen(userId, penId) {
        return await User.findByIdAndUpdate(userId, { $pull: { likedPens: penId } }, { new: true });
    }
}

module.exports = new UserRepository();
