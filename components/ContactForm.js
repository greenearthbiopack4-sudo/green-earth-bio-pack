'use client';

import { useState } from 'react';

const TO_EMAIL = 'greenearthbiopack4@gmail.com';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(e) {
    e.preventDefault();

    const form = e.currentTarget;
    const formData = new FormData(form);

    const payload = {
      name: formData.get('name')?.toString().trim(),
      company: formData.get('company')?.toString().trim(),
      phone: formData.get('phone')?.toString().trim(),
      email: formData.get('email')?.toString().trim(),
      requirement: formData.get('requirement')?.toString().trim(),
      message: formData.get('message')?.toString().trim(),
    };

    setLoading(true);
    setStatus('Sending your enquiry...');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        throw new Error(data.message || 'Unable to send enquiry');
      }

      form.reset();
      setStatus(`Thank you. Your enquiry has been sent successfully.`);
    } catch (err) {
      setStatus(
        `Could not send automatically. Please email ${TO_EMAIL} directly or call 9845741333 / 9972672727.`
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="contactForm">
      <input name="name" placeholder="Your name" required />

      <input name="company" placeholder="Company / business name" />

      <input name="phone" placeholder="Phone number" required />

      <input name="email" placeholder="Email address" type="email" required />

      <select name="requirement" defaultValue="Compostable carry bags">
        <option>Compostable carry bags</option>
        <option>Garbage bags</option>
        <option>Custom printed bags</option>
        <option>Bulk / industrial packaging</option>
        <option>Catalogue request</option>
      </select>

      <textarea
        name="message"
        placeholder="Tell us quantity, size, print/customization and delivery location"
        rows="5"
        required
      />

      <button className="button primary" type="submit" disabled={loading}>
        {loading ? 'Sending...' : 'Send Enquiry'}
      </button>

      {status && <p className="formStatus">{status}</p>}
    </form>
  );
}