const penRepository = require('../repositories/penRepository');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');

class PenService {
    async createPen(penData, userId) {
        return await penRepository.create({ ...penData, owner: userId });
    }

    async getPen(id) {
        const pen = await penRepository.findById(id);
        if (!pen) {
            throw new AppError('Pen not found', 404);
        }
        await penRepository.incrementViews(id);
        return pen;
    }

    async updatePen(id, updateData, userId) {
        const pen = await penRepository.findById(id);
        if (!pen) {
            throw new AppError('Pen not found', 404);
        }
        
        if (pen.owner._id.toString() !== userId.toString()) {
            throw new AppError('You do not have permission to update this pen', 403);
        }

        return await penRepository.update(id, updateData);
    }

    async deletePen(id, userId) {
        const pen = await penRepository.findById(id);
        if (!pen) {
            throw new AppError('Pen not found', 404);
        }

        if (pen.owner._id.toString() !== userId.toString()) {
            throw new AppError('You do not have permission to delete this pen', 403);
        }

        return await penRepository.delete(id);
    }

    async forkPen(id, userId) {
        const originalPen = await penRepository.findById(id);
        if (!originalPen) {
            throw new AppError('Original pen not found', 404);
        }

        const forkedPenData = {
            title: `Fork of ${originalPen.title}`,
            description: originalPen.description,
            html: originalPen.html,
            css: originalPen.css,
            js: originalPen.js,
            libraries: originalPen.libraries,
            tags: originalPen.tags,
            forkedFrom: originalPen._id,
            owner: userId
        };

        return await penRepository.create(forkedPenData);
    }

    async likePen(id, userId) {
        const pen = await penRepository.findById(id);
        if (!pen) throw new AppError('Pen not found', 404);

        const user = await userRepository.findById(userId);
        const isLiked = user.likedPens.includes(id);

        if (isLiked) {
            await userRepository.removeLikedPen(userId, id);
            return await penRepository.updateLikes(id, -1);
        } else {
            await userRepository.addLikedPen(userId, id);
            return await penRepository.updateLikes(id, 1);
        }
    }

    async getTrendingPens() {
        return await penRepository.findAll({ isPublic: true }, { 'stats.views': -1 }, 10);
    }

    async searchPens(query) {
        return await penRepository.findAll({ 
            isPublic: true, 
            $text: { $search: query } 
        });
    }
}

module.exports = new PenService();
