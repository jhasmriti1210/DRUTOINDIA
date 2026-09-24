import { sendFounderContactEmail } from "../services/emailservice.js";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const contactFounder = async (req, res) => {
    try {
        const {
            natureOfEnquiry,
            fullName,
            email,
            phone,
            message,
        } = req.body;

        if (!fullName?.trim() || !message?.trim() || !emailRegex.test(email || "")) {
            return res.status(400).json({
                success: false,
                message: "Please provide your name, a valid email, and a message",
            });
        }

        await sendFounderContactEmail({
            natureOfEnquiry: natureOfEnquiry?.trim(),
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone?.trim(),
            message: message.trim(),
        });

        return res.status(200).json({
            success: true,
            message: "Message sent to Abhishek",
        });
    } catch (error) {
        console.error("Founder contact error:", error);

        return res.status(500).json({
            success: false,
            message: "Unable to send your message right now",
            error: error.message,
        });
    }
};
