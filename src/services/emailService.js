import emailjs from 'emailjs-com';

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export function isEmailConfigured() {
  return Boolean(serviceId && templateId && publicKey);
}

export async function sendContactEmail(formData) {
  if (!isEmailConfigured()) {
    throw new Error('EmailJS is not configured. Add your VITE_EMAILJS values in .env.');
  }

  return emailjs.send(
    serviceId,
    templateId,
    {
      full_name: formData.fullName,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    },
    publicKey,
  );
}
