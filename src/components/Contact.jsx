import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import emailjs from '@emailjs/browser';
import { A } from '../data/assets.js';
import { CONTACT } from '../data/content.js';
import Reveal from './Reveal.jsx';
import '../styles/Contact.css';

const SERVICE_ID = 'service_pc3dyms';
const TEMPLATE_ID = 'template_b1vqw1h';
const PUBLIC_KEY = 'Lfyub-o2MFpQyLNKG'; // paste the key that is already working

export default function Contact() {
  const [sending, setSending] = useState(false);
  const [toast, setToast] = useState(null);
  const [subject, setSubject] = useState('');

  // The service popup's "Start a project" button prefills the subject line.
  useEffect(() => {
    const onPrefill = (e) => setSubject(e.detail.subject);
    window.addEventListener('contact:prefill', onPrefill);
    return () => window.removeEventListener('contact:prefill', onPrefill);
  }, []);

  // Close the popup after 4 seconds.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget; // save it before the await
    const data = new FormData(form);
    const name = data.get('name');

    setSending(true);
    setToast(null);

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        {
          name,
          email: data.get('email'),
          subject: data.get('subject') || `Message from ${name}`,
          message: data.get('message'),
        },
        { publicKey: PUBLIC_KEY }
      );
      setToast({ type: 'success', text: 'Message sent successfully!' });
      form.reset();
      setSubject('');
    } catch (error) {
      console.error('EmailJS error:', error);
      setToast({ type: 'error', text: 'Failed to send. Please try again.' });
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="contact">
      <Reveal className="contact__panel">
        <div className="contact__intro">
          <h2>Let’s Work <br />Together!</h2>
          <p>Have a project in mind? Let’s create <br />something great.</p>
        </div>

        <form className="contact__form" onSubmit={onSubmit}>
          <div className="contact__row">
            <input name="name" type="text" placeholder="Your Name" aria-label="Your Name" required />
            <input name="email" type="email" placeholder="Your Email" aria-label="Your Email" required />
          </div>
          <input name="subject" type="text" placeholder="Subject" aria-label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <textarea name="message" placeholder="Your Message" aria-label="Your Message" required />
          <button type="submit" className="contact__send btn-grad" disabled={sending}>
            {sending ? 'Sending…' : 'Send Message'}
            <img src={A.send} alt="" width="17" height="17" />
          </button>
        </form>

        <dl className="contact__details">
          <div><dt>Email</dt><dd><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></dd></div>
          <div><dt>Phone</dt><dd><a href={`tel:${CONTACT.phone.replace(/\s/g, '')}`}>{CONTACT.phone}</a></dd></div>
          <div><dt>Location</dt><dd className="bold">{CONTACT.location}</dd></div>
        </dl>
      </Reveal>

      {toast && createPortal(
        <div className={`toast toast--${toast.type}`} role="status">
          <span>{toast.type === 'success' ? '✓' : '✕'} {toast.text}</span>
          <button type="button" onClick={() => setToast(null)} aria-label="Close">×</button>
        </div>,
        document.body
      )}
    </section>
  );
}