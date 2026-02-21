const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors({
  origin: "https://suraj-creative-portfolio.vercel.app", // Aapka live frontend URL
  methods: ["POST", "GET"],
  credentials: true
}));
app.use(express.json());

// Nodemailer Transporter Setup
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER, 
    pass: process.env.EMAIL_PASS, 
  },
});

app.post("/send-email", (req, res) => {
  const { user_name, user_email, subject, message } = req.body;

  const mailOptions = {
    from: user_email,
    to: process.env.EMAIL_USER, // Message aapko is email par milega
    subject: `Portfolio Contact: ${subject}`,
    text: `You have a new message from:\n\nName: ${user_name}\nEmail: ${user_email}\n\nMessage:\n${message}`,
  };

  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      console.log("Error:", error);
      return res.status(500).json({ success: false, message: "Error sending email" });
    }
    console.log("Email sent: " + info.response);
    res.status(200).json({ success: true, message: "Message sent successfully" });
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend server is running on port ${PORT}`));
