const { Resend } = require("resend");
const resend = new Resend(process.env.RESEND_API_KEY);

async function sendVerificationOTP(email, otp) {
    const subject = "Email Verification OTP";
    const text = `Your OTP for email verification is: ${otp}. It will expire in 20 minutes.`;
    const html = `<p>Your OTP for email verification is: <strong>${otp}</strong>. It will expire in 20 minutes.</p>`;

    console.log("Email service loaded.", email);
    console.log("subject", subject);
    console.log("text", text);
}

async function sendEmail(email, subject, text, html) {
    const { data } = await resend.emails.send({
        from: process.env.EMAIL_FROM,
        to: email,
        subject: subject,
        text: text,
        html: html,
    });

    if (error) {
        throw new Error(`Failed to send email: ${error.message}`);

    return data;
    }
}