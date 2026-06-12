import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { FiCheckCircle, FiSend, FiXCircle } from 'react-icons/fi';
import { sendContactEmail } from '../../services/emailService';

const initialForm = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

function validateForm(formData) {
  const errors = {};

  if (!formData.fullName.trim()) {
    errors.fullName = 'Full name is required.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
    errors.email = 'Enter a valid email address.';
  }

  if (!formData.subject.trim()) {
    errors.subject = 'Subject is required.';
  }

  if (formData.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

function Field({ label, name, type = 'text', value, error, onChange, textarea = false }) {
  const inputClasses = `mt-2 w-full rounded-xl border bg-white/[0.045] px-4 py-3 text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/45 focus:bg-cyan-300/[0.06] ${
    error ? 'border-rose-300/45' : 'border-white/10'
  }`;

  return (
    <motion.label
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      className="block"
    >
      <span className="text-sm font-bold text-slate-200">{label}</span>
      {textarea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          rows="5"
          className={`${inputClasses} resize-none`}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          className={inputClasses}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
        />
      )}
      {error && (
        <span id={`${name}-error`} className="mt-2 block text-sm font-semibold text-rose-200">
          {error}
        </span>
      )}
    </motion.label>
  );
}

export default function ContactForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const nextErrors = validateForm(formData);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus('error');
      setFeedback('Please fix the highlighted fields before sending.');
      return;
    }

    try {
      setStatus('loading');
      setFeedback('');
      await sendContactEmail(formData);
      setStatus('success');
      setFeedback('Message sent successfully. I will get back to you soon.');
      setFormData(initialForm);
    } catch (error) {
      setStatus('error');
      setFeedback(error.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      onSubmit={handleSubmit}
      className="glass-panel gradient-border rounded-2xl p-6 sm:p-7"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full Name"
          name="fullName"
          value={formData.fullName}
          error={errors.fullName}
          onChange={handleChange}
        />
        <Field
          label="Email Address"
          name="email"
          type="email"
          value={formData.email}
          error={errors.email}
          onChange={handleChange}
        />
      </div>

      <div className="mt-5">
        <Field
          label="Subject"
          name="subject"
          value={formData.subject}
          error={errors.subject}
          onChange={handleChange}
        />
      </div>

      <div className="mt-5">
        <Field
          label="Message"
          name="message"
          value={formData.message}
          error={errors.message}
          onChange={handleChange}
          textarea
        />
      </div>

      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            key={feedback}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className={`mt-5 flex items-center gap-3 rounded-xl border p-4 text-sm font-semibold ${
              status === 'success'
                ? 'border-emerald-300/25 bg-emerald-300/[0.08] text-emerald-100'
                : 'border-rose-300/25 bg-rose-300/[0.08] text-rose-100'
            }`}
            role="status"
          >
            {status === 'success' ? <FiCheckCircle /> : <FiXCircle />}
            <span>{feedback}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button type="submit" className="btn-primary mt-6 w-full" disabled={status === 'loading'}>
        <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
        <FiSend />
      </button>
    </motion.form>
  );
}
