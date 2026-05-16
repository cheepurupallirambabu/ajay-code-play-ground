const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
    // 1) Create a transporter
    // We use a simple fallback if no credentials are provided
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST || 'smtp.ethereal.email',
        port: process.env.EMAIL_PORT || 587,
        auth: {
            user: process.env.EMAIL_USERNAME || 'ethereal.user@ethereal.email',
            pass: process.env.EMAIL_PASSWORD || 'ethereal_password'
        }
    });

    // 2) Define the email options
    const mailOptions = {
        from: 'CodePlay Pro <noreply@codeplaypro.com>',
        to: options.email,
        subject: options.subject,
        text: options.message,
        html: options.html
    };

    // 3) Actually send the email
    try {
        if (!process.env.EMAIL_HOST) {
            console.log('===================================================');
            console.log('📧 MOCK EMAIL SENT (Configure SMTP to send real emails)');
            console.log(`To: ${options.email}`);
            console.log(`Subject: ${options.subject}`);
            console.log(`Message: \n${options.message}`);
            console.log('===================================================');
        } else {
            await transporter.sendMail(mailOptions);
        }
    } catch (error) {
        console.error("Error sending email: ", error);
        throw new Error('There was an error sending the email. Try again later!');
    }
};

module.exports = sendEmail;
