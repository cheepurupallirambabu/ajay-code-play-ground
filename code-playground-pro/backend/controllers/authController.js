const authService = require('../services/authService');
const catchAsync = require('../utils/catchAsync');

exports.register = catchAsync(async (req, res) => {
    const { user } = await authService.register(req.body);

    res.status(201).json({
        status: 'success',
        message: 'OTP sent to email',
        data: { user: { email: user.email, username: user.username } }
    });
});

exports.verifyOTP = catchAsync(async (req, res) => {
    const { email, otp } = req.body;
    const { user, token } = await authService.verifyOTP(email, otp);

    res.status(200).json({
        status: 'success',
        token,
        data: { user }
    });
});

exports.login = catchAsync(async (req, res) => {
    const { email, password } = req.body;
    const { user, token } = await authService.login(email, password);

    res.status(200).json({
        status: 'success',
        token,
        data: { user }
    });
});

exports.getMe = catchAsync(async (req, res) => {
    res.status(200).json({
        status: 'success',
        data: { user: req.user }
    });
});
