const Pen = require('../models/Pen');

class PenRepository {
    async findById(id) {
        return await Pen.findById(id).populate('owner', 'username avatar');
    }

    async findAll(filter = {}, sort = { createdAt: -1 }, limit = 20, skip = 0) {
        return await Pen.find(filter)
            .sort(sort)
            .limit(limit)
            .skip(skip)
            .populate('owner', 'username avatar');
    }

    async create(penData) {
        return await Pen.create(penData);
    }

    async update(id, updateData) {
        return await Pen.findByIdAndUpdate(id, updateData, { new: true, runValidators: true });
    }

    async delete(id) {
        return await Pen.findByIdAndDelete(id);
    }

    async count(filter = {}) {
        return await Pen.countDocuments(filter);
    }

    async incrementViews(id) {
        return await Pen.findByIdAndUpdate(id, { $inc: { 'stats.views': 1 } });
    }

    async updateLikes(id, increment) {
        return await Pen.findByIdAndUpdate(id, { $inc: { 'stats.likes': increment } }, { new: true });
    }
}

module.exports = new PenRepository();
