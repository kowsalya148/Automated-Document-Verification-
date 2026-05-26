const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "kowsalya14804@gmail.com",
    pass: "kspsuzzsirgk aezv" // Gmail App Password
  }
});

async function sendEmail(to, subject, html) {
  await transporter.sendMail({
    from: '"Document Verification" <kowsalya14804@gmail.com>',
    to,
    subject,
    html
  });
}

module.exports = sendEmail;
