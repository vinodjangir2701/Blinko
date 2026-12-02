const nodemailer = require("nodemailer");


const sendOtpMail = async (toEmail, otp) => {
  try {

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      service: "gmail",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: `"Blinko Ecomm Website" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: "OTP Verification",
      html: `
        <h2>Email Verification</h2>
        <p>Your OTP is:</p>
        <h1>${otp}</h1>
        <p>This OTP is valid for 3 minutes.</p>
      `,
    };

    await transporter.sendMail(mailOptions);
    return "Email sent successfully";

  } catch (error) {
    return error.message
  }
}


const sendOrderMail = async (toEmail, order) => {
  try {

    // Create a transporter using SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      service: "gmail",
      port: 587,
      secure: false,
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });


    const mailOptions = {
      from: `"Blinko Ecomm Website" <${process.env.EMAIL_USER}>`,
      to: toEmail,
      subject: "Order Placed Successfully - Blinko",
      html: `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #eee; border-radius: 10px; color: #333;">

      <h2 style="color: #16a34a; text-align: center;">
        🎉 Order Placed Successfully!
      </h2>

      <p>Hi ${order.shippingAddress?.name || "Customer"},</p>

      <p>
        Thank you for shopping with <strong>Blinko</strong>!
        We're happy to inform you that your order has been placed successfully.
      </p>

      <div style="background: #f8fafc; padding: 15px; border-radius: 8px; margin: 20px 0;">
        <h3 style="margin-top: 0;">Order Details</h3>
        <p><strong>Order ID:</strong> order </p>
        
<p><strong>Order Items:</strong></p>

${order.items.map((item) => `
  <div style="display: flex; align-items: center; gap: 15px; padding: 12px; border-bottom: 1px solid #eee;">

    <img
      src="${item.thumbnail}"
      alt="${item.name}"
      width="80"
      height="80"
      style="object-fit: contain; border-radius: 8px;"
    />

    <div>
      <h3 style="margin: 0 0 8px;">${item.name}</h3>

      <p style="margin: 4px 0;">
        Original Price:
        <del>₹${item.originalPrice}</del>
      </p>

      <p style="margin: 4px 0;">
        Final Price:
        <strong>₹${item.finalPrice}</strong>
      </p>

      <p style="margin: 4px 0;">
        Quantity: ${item.quantity}
      </p>
    </div>

  </div>
`).join("")}

        <p><strong>Total Amount:</strong> ₹${order.finalTotal}</p>
        <p><strong>Order Status:</strong> Confirmed</p>
      </div>

      <p>
        We're getting your order ready. You'll receive updates
        as your order moves through the delivery process.
      </p>

      <p>Thank you for choosing Blinko!</p>

      <p style="margin-top: 25px;">
        Best Regards,<br/>
        <strong>Blinko Team</strong>
      </p>

      <hr style="border: none; border-top: 1px solid #eee;"/>

      <p style="font-size: 12px; color: #888; text-align: center;">
        This is an automated email. Please do not reply.
      </p>

    </div>
  `,
    };


    await transporter.sendMail(mailOptions);
    return "Email sent successfully";

  } catch (error) {
    return error.message
  }
}

module.exports = { sendOtpMail, sendOrderMail };
