import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { firstname, lastname, email, phone, service, message } = await req.json();

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

const adminMail = {
  from: process.env.EMAIL_USER,
  to: process.env.EMAIL_USER, 
  subject: `🔔 New Message from ${firstname} ${lastname}`,
  html: `
    <div style="font-family: sans-serif; padding: 20px; border: 1px solid #1e40af;">
      <h2 style="color: #1e40af;">New message</h2>
      <p><strong>From:</strong> ${firstname} ${lastname} (${email})</p>
      <p><strong>Service:</strong> ${service}</p>
      <p><strong>Message:</strong></p>
      <div style="background: #f9f9f9; padding: 15px; border-radius: 5px;">
        ${message}
      </div>
      <p style="margin-top: 20px; font-size: 12px; color: #888;">
        Sent via your Next.js Portfolio Contact Form
      </p>
    </div>
  `,
};

    const clientMail = {
      from: process.env.EMAIL_USER,
      to: email,
      subject: "We've received your message!",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #eee; padding: 20px;">
          <h1 style="color: #27272c;">Hello ${firstname},</h1>
          <p>Thank you for reaching out to me regarding <strong>${service}</strong>.</p>
          <p>I have received your message and will get back to you within 24 hours.</p>
          <br />
          <p>Best Regards,</p>
          <p><strong>Innocent Logger</strong></p>
        </div>
      `,
    };

    await Promise.all([
      transporter.sendMail(adminMail),
      transporter.sendMail(clientMail),
    ]);

    return NextResponse.json({ message: "Success" }, { status: 200 });
  } catch (error) {
    console.error("Nodemailer Error:", error);
    return NextResponse.json({ message: "Error sending emails" }, { status: 500 });
  }
}