const nodemailer = require("nodemailer");

async function sendTestEmail() {
  try {
    const testAccount = await nodemailer.createTestAccount();

    const transporter = nodemailer.createTransport({
      host: testAccount.smtp.host,
      port: testAccount.smtp.port,
      secure: testAccount.smtp.secure,
      auth: {
        user: testAccount.user,
        pass: testAccount.pass
      }
    });

    const info = await transporter.sendMail({
      from: 'node-checkpoint@example.com',
      to: 'your-email@example.com',
      subject: 'Node.js Email Sender Test',
      text: 'Hello from Node.js using nodemailer!',
      html: '<p>Hello from <strong>Node.js</strong> using nodemailer!</p>'
    });

    console.log("Message sent:", info.messageId);
    console.log("Preview URL:", nodemailer.getTestMessageUrl(info));
    console.log("Replace 'your-email@example.com' with your own email address to send a real email.");
  } catch (err) {
    console.error("Failed to send email:", err);
  }
}

sendTestEmail();
