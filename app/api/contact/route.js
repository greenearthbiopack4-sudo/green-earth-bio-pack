import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    if (!process.env.RESEND_API_KEY) {
      return Response.json(
        { ok: false, message: 'RESEND_API_KEY is missing' },
        { status: 500 }
      );
    }

    const body = await req.json();

    const {
      name,
      company,
      phone,
      email,
      requirement,
      message,
    } = body;

    if (!name || !phone || !email || !message) {
      return Response.json(
        { ok: false, message: 'Please fill all required fields.' },
        { status: 400 }
      );
    }

    const result = await resend.emails.send({
      from: 'Green Earth Bio Pack <onboarding@resend.dev>',
      to: 'greenearthbiopack4@gmail.com',
      subject: `New Website Enquiry from ${name}`,
      replyTo: email,
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6;">
          <h2>New Website Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Company:</strong> ${company || '-'}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Requirement:</strong> ${requirement || '-'}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        </div>
      `,
    });

    if (result.error) {
      return Response.json(
        { ok: false, message: result.error.message },
        { status: 500 }
      );
    }

    return Response.json({ ok: true, message: 'Enquiry sent successfully.' });
  } catch (error) {
    return Response.json(
      { ok: false, message: error.message || 'Server error' },
      { status: 500 }
    );
  }
}