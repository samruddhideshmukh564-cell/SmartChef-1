import { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '../context/ToastContext';

export default function Contact() {
  const { showToast } = useToast();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Full name is required.';
    if (!form.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Subject is required.';
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please write a message (at least 10 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      showToast('Please fix the highlighted fields before submitting.', 'error');
      return;
    }

    setSubmitted(true);
    showToast('Demo message validated & recorded locally!', 'success');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">Get in Touch</span>
          <h2 className="section-title">We'd Love to Hear From You</h2>
          <p className="section-subtitle">
            Questions, catering inquiries, or feedback? Send us a note.
          </p>
        </div>

        <div className="contact-wrapper">
          <div className="contact-info-box">
            <div>
              <h3>Contact Information</h3>
              <p style={{ color: '#E2CBBF', marginTop: '8px', fontSize: '0.94rem' }}>
                Reach out to our kitchen support team anytime. (Demo contact
                form &mdash; no messages are sent to an external server.)
              </p>
            </div>

            <div className="contact-info-list">
              <div className="contact-info-item">
                <MapPin size={20} color="#F26A38" />
                <span>42 Culinary Avenue, Indiranagar, Bengaluru 560038</span>
              </div>
              <div className="contact-info-item">
                <Phone size={20} color="#F26A38" />
                <span>+91 98765 43210 (Demo)</span>
              </div>
              <div className="contact-info-item">
                <Mail size={20} color="#F26A38" />
                <span>hello@foodexplorer.demo</span>
              </div>
            </div>
          </div>

          <form className="form-grid" onSubmit={handleSubmit} noValidate>
            {submitted && (
              <div
                style={{
                  padding: '12px 16px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--accent-light)',
                  color: 'var(--accent)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  fontWeight: 600,
                  fontSize: '0.9rem',
                }}
              >
                <CheckCircle2 size={18} />
                Thank you! Your demo message has been validated and logged.
              </div>
            )}

            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="contact-name">Full Name</label>
                <input
                  id="contact-name"
                  type="text"
                  placeholder="Enter your name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                />
                {errors.name && <span className="field-error">{errors.name}</span>}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
                {errors.email && <span className="field-error">{errors.email}</span>}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject">Subject</label>
              <input
                id="contact-subject"
                type="text"
                placeholder="Order inquiry, feedback, catering..."
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
              />
              {errors.subject && <span className="field-error">{errors.subject}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                rows="4"
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
              {errors.message && <span className="field-error">{errors.message}</span>}
            </div>

            <button type="submit" className="btn btn-primary" style={{ justifySelf: 'start' }}>
              <Send size={16} /> Submit Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
