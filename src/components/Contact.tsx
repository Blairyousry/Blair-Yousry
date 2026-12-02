import React, { useState } from 'react';
import { SITE } from '../config';

type Status = 'idle' | 'sending' | 'done' | 'error';

export function Contact({ notify }: { notify: (m: string) => void }) {
  const [f, setF] = useState({ name: '', email: '', phone: '', message: '' });
  const [status, setStatus] = useState<Status>('idle');
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!f.name.trim() || !f.message.trim()) { notify('Please add your name and a message.'); return; }
    if (!f.email.trim() && !f.phone.trim()) { notify('Add an email or a phone so I can reply.'); return; }
    if (SITE.formEndpoint) {
      setStatus('sending');
      try {
        const res = await fetch(SITE.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ access_key: SITE.formAccessKey, subject: 'New message from your portfolio', ...f }),
        });
        if (!res.ok) throw new Error('bad status');
        setStatus('done'); setF({ name: '', email: '', phone: '', message: '' });
        notify('Message sent. Thank you!');
      } catch {
        setStatus('error'); notify('Could not send. Try WhatsApp or email instead.');
      }
      return;
    }
    // No form service connected yet: open WhatsApp with the message filled in.
    const text = `Hi Blair, I am ${f.name}.\n${f.message}\n\nEmail: ${f.email || '-'}\nPhone: ${f.phone || '-'}`;
    window.open(`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setStatus('done'); notify('Opening WhatsApp with your message.');
  };

  return (
    <section className="s" id="contact">
      <div className="eb rv">06 / Say hi</div>
      <h2 className="rv">Get in <em>touch</em></h2>
      <div className="ct">
        <div className="cd rv">
          <a href={`mailto:${SITE.email}`}><b>Email</b><span>{SITE.email}</span></a>
          <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer"><b>LinkedIn</b><span>linkedin.com/in/blair-yousry</span></a>
          <a href={SITE.github} target="_blank" rel="noopener noreferrer"><b>GitHub</b><span>github.com/Blairyousry</span></a>
          <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noopener noreferrer"><b>WhatsApp</b><span>{SITE.phoneLabel}</span></a>
        </div>
        <form className="rv" onSubmit={submit} noValidate>
          <input name="name" placeholder="Name" autoComplete="name" value={f.name} onChange={set('name')} />
          <input name="email" type="email" placeholder="Email" autoComplete="email" value={f.email} onChange={set('email')} />
          <input name="phone" type="tel" placeholder="Phone" autoComplete="tel" value={f.phone} onChange={set('phone')} />
          <textarea name="message" rows={4} placeholder="Message" value={f.message} onChange={set('message')} />
          <button className="pill p send" type="submit" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
        </form>
      </div>
    </section>
  );
}
