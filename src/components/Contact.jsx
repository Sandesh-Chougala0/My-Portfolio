import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock } from 'lucide-react';
import './Contact.css';

const EMAIL = 'sandeshchougala.vtu@gmail.com';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (status) setStatus(null);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, email and message.' });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setStatus({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }

    const subject = formData.subject.trim() || `Portfolio enquiry from ${formData.name.trim()}`;
    const body = [
      `Name: ${formData.name.trim()}`,
      `Email: ${formData.email.trim()}`,
      '',
      formData.message.trim(),
    ].join('\n');

    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setStatus({
      type: 'success',
      text: `Your email app should open with the message ready to send. If it doesn’t, email ${EMAIL} directly.`,
    });
  };

  return (
    <section id="contact" className="contact-section section-py">
      <div className="container">
        <div className="section-header">
          <span className="section-tag">06 / TRADE</span>
          <h2 className="section-title">Open a trade</h2>
          <p className="section-subtitle">
            Have a project, an internship opportunity or a question? Open a trade and I’ll get back to you.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-info-title">SERVER DETAILS</h3>
            <p className="contact-info-sub">
              Prefer email? These are the best channels to reach me.
            </p>
            <p className="server-ping"><span className="ping-dot" aria-hidden="true" /> PING: REPLY WITHIN 24H</p>

            <ul className="contact-channels">
              <li className="contact-channel">
                <div className="contact-channel-icon">
                  <Mail size={20} aria-hidden="true" />
                </div>
                <div>
                  <span className="contact-channel-label">Email</span>
                  <a href={`mailto:${EMAIL}`} className="contact-channel-value">
                    {EMAIL}
                  </a>
                </div>
              </li>

              <li className="contact-channel">
                <div className="contact-channel-icon">
                  <Phone size={20} aria-hidden="true" />
                </div>
                <div>
                  <span className="contact-channel-label">Phone</span>
                  <a href="tel:+916360428201" className="contact-channel-value">
                    +91 6360428201
                  </a>
                </div>
              </li>

              <li className="contact-channel">
                <div className="contact-channel-icon">
                  <MapPin size={20} aria-hidden="true" />
                </div>
                <div>
                  <span className="contact-channel-label">Location</span>
                  <span className="contact-channel-value">Belagavi, Karnataka, India</span>
                </div>
              </li>

              <li className="contact-channel">
                <div className="contact-channel-icon">
                  <Clock size={20} aria-hidden="true" />
                </div>
                <div>
                  <span className="contact-channel-label">Availability</span>
                  <span className="contact-channel-value">Open to remote &amp; onsite roles</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="contact-form-wrapper">
            <p className="command-label">COMMAND BLOCK / / MESSAGE</p>
            {status && (
              <div className={`form-feedback ${status.type}`} role="status">
                <span>{status.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name" className="form-label">
                    Your name <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="e.g. John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="email" className="form-label">
                    Your email <span className="required">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="e.g. john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="subject" className="form-label">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  placeholder="e.g. Internship inquiry / Web development project"
                  value={formData.subject}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="message" className="form-label">
                  Message <span className="required">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell me about your project, team or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  className="form-textarea"
                  required
                />
              </div>

              <button type="submit" className="btn btn-primary form-submit">
                <span>SEND MESSAGE</span>
                <Send size={18} aria-hidden="true" />
              </button>

              <p className="form-note">
                Executes in your email app with the message prefilled. Nothing is stored on this site.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
