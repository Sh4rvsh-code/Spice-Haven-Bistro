import { NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, email, phone, date, time, guests, specialRequests } = body;

    // Validate required fields
    if (!name || !email || !phone || !date || !time || !guests) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    // Create transporter (configure with your email service)
    const transporter = nodemailer.createTransporter({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: process.env.SMTP_PORT || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email content
    const emailContent = `
      <h2>New Reservation Request</h2>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Time:</strong> ${time}</p>
      <p><strong>Number of Guests:</strong> ${guests}</p>
      ${specialRequests ? `<p><strong>Special Requests:</strong> ${specialRequests}</p>` : ''}
      
      <hr>
      <p><em>This reservation was submitted through the Spice Haven Bistro website.</em></p>
    `;

    // Send email
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.RESTAURANT_EMAIL || 'info@spicehavenbistro.com',
      subject: `New Reservation Request - ${name}`,
      html: emailContent,
    });

    // Send confirmation email to customer
    const customerEmailContent = `
      <h2>Reservation Confirmation</h2>
      <p>Dear ${name},</p>
      <p>Thank you for choosing Spice Haven Bistro! We have received your reservation request:</p>
      
      <div style="background-color: #f8f9fa; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Date:</strong> ${date}</p>
        <p><strong>Time:</strong> ${time}</p>
        <p><strong>Number of Guests:</strong> ${guests}</p>
        ${specialRequests ? `<p><strong>Special Requests:</strong> ${specialRequests}</p>` : ''}
      </div>
      
      <p>We will contact you shortly to confirm your reservation. If you have any questions, please don't hesitate to reach out to us at (555) 123-SPICE.</p>
      
      <div style="background-color: #25D366; padding: 15px; border-radius: 8px; margin: 20px 0; text-align: center;">
        <p style="color: white; margin: 0; font-weight: bold;">Quick Contact via WhatsApp</p>
        <a href="https://wa.me/15551237423?text=Hi! I have a question about my reservation for ${date} at ${time}. Name: ${name}" 
           style="color: white; text-decoration: none; font-weight: bold;">
          Message us on WhatsApp
        </a>
      </div>
      
      <p>We look forward to serving you!</p>
      
      <p>Best regards,<br>
      The Spice Haven Bistro Team</p>
    `;

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: 'Reservation Confirmation - Spice Haven Bistro',
      html: customerEmailContent,
    });

    return NextResponse.json(
      { message: 'Reservation submitted successfully' },
      { status: 200 }
    );

  } catch (error) {
    console.error('Booking error:', error);
    return NextResponse.json(
      { error: 'Failed to submit reservation' },
      { status: 500 }
    );
  }
}
