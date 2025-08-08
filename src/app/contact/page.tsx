"use client";
import { useState, useTransition } from 'react';
import Container from '@/components/Container';
import Button from '@/components/Button';
import Reveal from '@/components/Reveal';
import { sendContactEmail } from './action';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<null | { ok: boolean; error?: string }>(null);
  const [isPending, startTransition] = useTransition();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    startTransition(async () => {
      const res = await sendContactEmail({ name, email, message });
      setStatus(res);
      if (res.ok) {
        setName('');
        setEmail('');
        setMessage('');
      }
    });
  }

  return (
    <Container className="py-16 sm:py-24">
      <Reveal direction="up" delayMs={80} durationMs={1100}>
        <h1 className="font-serif text-4xl">Contact</h1>
      </Reveal>
      <Reveal direction="up" delayMs={160} durationMs={1100}>
        <p className="mt-6 max-w-2xl text-lg/8 text-zinc-700">
          Tell us about your idea or project. Send a quick note below and we’ll reply within two business days.
        </p>
      </Reveal>

      <Reveal direction="up" delayMs={240} durationMs={1100}>
        <form onSubmit={onSubmit} className="mt-10 max-w-2xl space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm text-zinc-700">Name</label>
              <input
                className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-ficus-green/70"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Doe"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-700">Email</label>
              <input
                type="email"
                className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 outline-none focus:border-ficus-green/70"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-zinc-700">Message</label>
            <textarea
              className="mt-1 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 min-h-40 outline-none focus:border-ficus-green/70"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write a short note about what you’re building..."
              required
            />
          </div>
          <div className="pt-2">
            <Button className="min-w-36" disabled={isPending}>
              {isPending ? 'Sending…' : 'Send message'}
            </Button>
          </div>
          {status && (
            <p className={`text-sm ${status.ok ? 'text-green-700' : 'text-red-700'}`}>
              {status.ok ? 'Thanks — your message has been sent.' : `Sorry, something went wrong. ${status.error ?? ''}`}
            </p>
          )}
        </form>
      </Reveal>
    </Container>
  );
}


