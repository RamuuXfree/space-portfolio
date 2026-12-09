import { useState, type FormEvent } from 'react';
import { contactConfig, personalInfo } from '../data/content';

export default function ContactForm() {
  const [status, setStatus] = useState('');
  const [draft, setDraft] = useState('');
  const [sending, setSending] = useState(false);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const field = (key: string) => String(values.get(key) ?? '').trim();
    const payload = {
      name: field('name'),
      email: field('email'),
      message: field('message'),
      website: field('website'),
    };
    if (payload.website || sending) return;
    if (payload.name.length < 2 || payload.message.length < 10) {
      setStatus('Enter a name of at least 2 characters and a message of at least 10 characters.');
      return;
    }
    setSending(true);
    setStatus('Sending…');
    setDraft('');
    try {
      const response = await fetch(contactConfig.endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => null);
      if (!(response.ok && result?.ok === true)) {
        const { serviceId, templateId, publicKey } = contactConfig.emailJs;
        if (!serviceId || !templateId || !publicKey) throw new Error('Transport unavailable');
        const { default: emailjs } = await import('@emailjs/browser');
        await emailjs.send(
          serviceId,
          templateId,
          {
            from_name: payload.name,
            from_email: payload.email,
            message: payload.message,
            to_email: personalInfo.email,
          },
          publicKey,
        );
      }
      setStatus('Your message was accepted for sending. Thank you!');
      form.reset();
    } catch {
      setStatus(
        'Sending failed. Your message is still here. Retry or send it from your email app.',
      );
      setDraft(
        'mailto:' +
          personalInfo.email +
          '?subject=' +
          encodeURIComponent('Portfolio inquiry from ' + payload.name) +
          '&body=' +
          encodeURIComponent(payload.name + ' <' + payload.email + '>\n\n' + payload.message),
      );
    } finally {
      setSending(false);
    }
  }
  return (
    <form
      onSubmit={submit}
      onChange={() => {
        setDraft('');
        setStatus('');
      }}
    >
      <fieldset disabled={sending}>
        <label>
          Name
          <input name="name" placeholder="Your name" required minLength={2} autoComplete="name" />
        </label>
        <label>
          Email
          <input
            name="email"
            placeholder="you@example.com"
            type="email"
            required
            autoComplete="email"
          />
        </label>
        <label>
          Message
          <textarea name="message" placeholder="Your message" rows={5} required minLength={10} />
        </label>
        <input name="website" hidden tabIndex={-1} autoComplete="off" aria-label="Website" />
        <button className="button solid" type="submit">
          {sending ? 'Sending…' : 'Send message ↗'}
        </button>
      </fieldset>
      <p role="status">{status}</p>
      {draft && (
        <a
          href={draft}
          onClick={() => setStatus('Requesting your email app. Send the draft there to finish.')}
        >
          Open email app ↗
        </a>
      )}
    </form>
  );
}
