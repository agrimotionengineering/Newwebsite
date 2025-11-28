import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validatedData = contactSchema.parse(body);

    // Create email transporter
    // Note: Configure these environment variables in production
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: parseInt(process.env.SMTP_PORT || '587'),
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD,
      },
    });

    // Email to organization
    const mailOptions = {
      from: process.env.SMTP_FROM || 'noreply@projectwheatrice.org',
      to: process.env.CONTACT_EMAIL || 'info@projectwheatrice.org',
      subject: `New Contact Form Submission from ${validatedData.name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${validatedData.name}</p>
        <p><strong>Email:</strong> ${validatedData.email}</p>
        <p><strong>Phone:</strong> ${validatedData.phone || 'Not provided'}</p>
        <p><strong>Message:</strong></p>
        <p>${validatedData.message.replace(/\n/g, '<br>')}</p>
      `,
    };

    // Confirmation email to user
    const confirmationOptions = {
      from: process.env.SMTP_FROM || 'noreply@projectwheatrice.org',
      to: validatedData.email,
      subject: 'Thank you for contacting Project Wheat and Rice',
      html: `
        <h2>Thank you for reaching out!</h2>
        <p>Dear ${validatedData.name},</p>
        <p>We have received your message and will get back to you as soon as possible.</p>
        <p>Here's a copy of your message:</p>
        <blockquote style="border-left: 4px solid #f97316; padding-left: 16px; margin: 16px 0;">
          ${validatedData.message.replace(/\n/g, '<br>')}
        </blockquote>
        <p>Best regards,<br>Project Wheat and Rice Team</p>
      `,
    };

    // Send emails (in production, you might want to use a service like SendGrid, Mailgun, etc.)
    if (process.env.SMTP_USER && process.env.SMTP_PASSWORD) {
      await transporter.sendMail(mailOptions);
      await transporter.sendMail(confirmationOptions);
    } else {
      // Log to console in development
      console.log('Contact form submission:', validatedData);
      console.log('Email sending disabled (no SMTP credentials)');
    }

    return NextResponse.json(
      { message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation error', details: error.errors },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
