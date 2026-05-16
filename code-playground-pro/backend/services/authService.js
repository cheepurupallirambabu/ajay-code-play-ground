const jwt = require('jsonwebtoken');
const userRepository = require('../repositories/userRepository');
const AppError = require('../utils/AppError');
const sendEmail = require('../utils/emailService');

class AuthService {
    generateToken(id) {
        return jwt.sign({ id }, process.env.JWT_SECRET, {
            expiresIn: '30d'
        });
    }

    async register(userData) {
        const { email, username } = userData;

        const userExists = await userRepository.findByEmail(email);
        if (userExists) {
            throw new AppError('User already exists with this email', 400);
        }

        const usernameExists = await userRepository.findByUsername(username);
        if (usernameExists) {
            throw new AppError('Username is already taken', 400);
        }

        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        const otpExpires = Date.now() + 10 * 60 * 1000; // 10 minutes

        const user = await userRepository.create({
            ...userData,
            isVerified: false,
            otp,
            otpExpires
        });

        const message = `Your OTP for CodePlay Pro registration is: ${otp}\nThis OTP is valid for 10 minutes.`;
        await sendEmail({
            email: user.email,
            subject: 'Your OTP for Registration',
            message
        });

        return { user };
    }

    async verifyOTP(email, otp) {
        const user = await userRepository.findByEmail(email);

        if (!user) {
            throw new AppError('User not found', 404);
        }

        if (user.isVerified) {
            throw new AppError('User already verified', 400);
        }

        if (user.otp !== otp || user.otpExpires < Date.now()) {
            throw new AppError('Invalid or expired OTP', 400);
        }

        user.isVerified = true;
        user.otp = undefined;
        user.otpExpires = undefined;
        await user.save();

        const token = this.generateToken(user._id);

        return { user, token };
    }

    async login(email, password) {
        const user = await userRepository.findByEmail(email);

        if (!user || !(await user.matchPassword(password))) {
            throw new AppError('Invalid email or password', 401);
        }

        if (!user.isVerified) {
            throw new AppError('Please verify your email first', 403);
        }

        const token = this.generateToken(user._id);
        
        // Remove password from output
        user.password = undefined;

        return { user, token };
    }
}

module.exports = new AuthService();
