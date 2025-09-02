const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");
require('dotenv').config();


const SENDER_EMAIL = process.env.SENDER_EMAIL;
const APP_PASSWORD = process.env.APP_PASSWORD;

const transporter = nodemailer.createTransport({
    host: process.env.HOST,
    port: process.env.PORT,
    secure: true,
    auth: { user: SENDER_EMAIL, pass: APP_PASSWORD }
});

router.post("/api/send-email", async (req, res) => {
    try {
        const { to, subject, html } = req.body;
        if (!to || !subject || !html) {
            return res.status(400).json({ error: "Missing required fields" });
        }

        await transporter.sendMail({
            from: SENDER_EMAIL,
            to,
            subject,
            html
        });

        res.status(200).json({ message: `Email sent to ${to}` });
    } catch (error) {
        console.error("Email Error:", error);
        res.status(500).json({ error: "Failed to send email" });
    }
});

module.exports = router;

