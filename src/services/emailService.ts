import emailjs from '@emailjs/browser';

interface RestaurantEmail {
  recipient: string;
  subject: string;
  fromName: string;
  replyTo: string;
  message: string;
}

export async function sendRestaurantEmail({
  recipient,
  subject,
  fromName,
  replyTo,
  message,
}: RestaurantEmail): Promise<void> {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as
    | string
    | undefined;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as
    | string
    | undefined;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as
    | string
    | undefined;

  if (!serviceId || !templateId || !publicKey) {
    throw new Error(
      'Email delivery is not configured. Follow EMAIL_SETUP.md to connect EmailJS.',
    );
  }

  await emailjs.send(
    serviceId,
    templateId,
    {
      to_email: recipient,
      subject,
      from_name: fromName,
      reply_to: replyTo,
      message,
    },
    publicKey,
  );
}