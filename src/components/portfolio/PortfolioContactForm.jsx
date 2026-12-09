import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { usePortfolioData } from '../../context/PortfolioContext.jsx';

const EMPTY_FORM = { name: '', email: '', subject: '', message: '' };

export default function PortfolioContactForm({ className = '' }) {
  const { sendContact } = usePortfolioData();
  const [form, setForm] = useState(EMPTY_FORM);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (status === 'sending') return;

    setStatus('sending');
    setError('');
    setSuccessMessage('');

    try {
      const response = await sendContact(form);
      setSuccessMessage(response?.message || 'Your message was submitted successfully.');
      setForm(EMPTY_FORM);
      setStatus('sent');
    } catch (requestError) {
      setError(requestError.message || 'Unable to send your message. Please try again.');
      setStatus('error');
    }
  }

  return (
    <form className={`portfolio-contact-form ${className}`} onSubmit={handleSubmit}>
      <div className="portfolio-contact-form__row">
        <label>
          Your name
          <input
            name="name"
            value={form.name}
            onChange={updateField}
            maxLength="100"
            autoComplete="name"
            required
          />
        </label>
        <label>
          Email address
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={updateField}
            maxLength="254"
            autoComplete="email"
            required
          />
        </label>
      </div>
      <label>
        Subject
        <input
          name="subject"
          value={form.subject}
          onChange={updateField}
          maxLength="150"
          required
        />
      </label>
      <label>
        Message
        <textarea
          name="message"
          value={form.message}
          onChange={updateField}
          minLength="10"
          maxLength="5000"
          rows="4"
          required
        />
      </label>
      {status === 'sent' && (
        <p className="portfolio-contact-form__success" role="status">
          <CheckCircle2 size={16} />
          {successMessage}
        </p>
      )}
      {status === 'error' && (
        <p className="portfolio-contact-form__error" role="alert">
          {error}
        </p>
      )}
      <button type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : 'Send message'} <Send size={15} />
      </button>
    </form>
  );
}
