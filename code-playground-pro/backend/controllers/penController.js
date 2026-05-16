const penService = require('../services/penService');
const catchAsync = require('../utils/catchAsync');

exports.createPen = catchAsync(async (req, res) => {
    const pen = await penService.createPen(req.body, req.user._id);
    res.status(201).json({ status: 'success', data: { pen } });
});

exports.getPen = catchAsync(async (req, res) => {
    const pen = await penService.getPen(req.params.id);
    res.status(200).json({ status: 'success', data: { pen } });
});

exports.updatePen = catchAsync(async (req, res) => {
    const pen = await penService.updatePen(req.params.id, req.body, req.user._id);
    res.status(200).json({ status: 'success', data: { pen } });
});

exports.deletePen = catchAsync(async (req, res) => {
    await penService.deletePen(req.params.id, req.user._id);
    res.status(204).json({ status: 'success', data: null });
});

exports.forkPen = catchAsync(async (req, res) => {
    const pen = await penService.forkPen(req.params.id, req.user._id);
    res.status(201).json({ status: 'success', data: { pen } });
});

exports.likePen = catchAsync(async (req, res) => {
    const pen = await penService.likePen(req.params.id, req.user._id);
    res.status(200).json({ status: 'success', data: { pen } });
});

exports.getTrending = catchAsync(async (req, res) => {
    const pens = await penService.getTrendingPens();
    res.status(200).json({ status: 'success', data: { pens } });
});

exports.search = catchAsync(async (req, res) => {
    const pens = await penService.searchPens(req.query.q);
    res.status(200).json({ status: 'success', data: { pens } });
});
