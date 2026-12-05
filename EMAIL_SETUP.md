# Email Setup

The reservation and contact forms send through EmailJS from the browser.

1. Replace the sample recipients in `src/config/emails.ts` with the restaurant's real inboxes.
2. Create an EmailJS email service and one email template.
3. Configure the template's **To Email** as `{{to_email}}`, **Subject** as `{{subject}}`, **From Name** as `{{from_name}}`, **Reply To** as `{{reply_to}}`, and include `{{message}}` in its body.
4. Copy `.env.example` to `.env.local` and fill in the service ID, template ID, and public key from EmailJS.
5. Restart the Vite server after changing `.env.local`.

The forms only show success after EmailJS accepts the send request. Restrict the EmailJS public key to the deployed site domain in the EmailJS dashboard.