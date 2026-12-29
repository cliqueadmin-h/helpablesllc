'use client';

import Link from 'next/link';
import { useEffect, useState, Suspense, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { teammateById } from '@/lib/teammates';
import CalendlyWidget from '@/components/CalendlyWidget';
import { getOffer, outcomes } from '@/lib/sales-offer';

const previewReadOnly = process.env.NEXT_PUBLIC_PREVIEW_READ_ONLY === '1';
const cmsUrl = process.env.NEXT_PUBLIC_STRAPI_URL
  || (process.env.NODE_ENV === 'development' ? 'http://localhost:1337' : '');
const storefrontTags = {
  utm_source: 'helpables_shop',
  utm_medium: 'referral',
  utm_campaign: 'software_storefront',
} as const;

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', required: true },
  { name: 'email', label: 'Work email', type: 'email', autoComplete: 'email', required: true },
  { name: 'phone', label: 'Phone (optional)', type: 'tel', autoComplete: 'tel' },
  { name: 'subject', label: 'Subject (optional)', type: 'text' },
] as const;

function ContactForm({ initialSubject, fromStorefront }: { initialSubject: string; fromStorefront: boolean }) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (previewReadOnly || !ready || status === 'loading') return;

    const values = new FormData(event.currentTarget);
    const data = {
      name: String(values.get('name') ?? '').trim(),
      email: String(values.get('email') ?? '').trim(),
      phone: String(values.get('phone') ?? '').trim(),
      subject: String(values.get('subject') ?? '').trim(),
      message: String(values.get('message') ?? '').trim(),
      ...(fromStorefront ? { leadSource: 'shopify_storefront' } : {}),
    };

    setStatus('loading');
    try {
      if (!cmsUrl || !data.name || !data.message) throw new Error('Inquiry unavailable or incomplete');
      const endpoint = `${cmsUrl.replace(/\/$/, '')}/api/contact-submissions`;
      const sendInquiry = (inquiry: typeof data) => fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: inquiry }),
      });
      let response = await sendInquiry(data);
      if (data.leadSource && response.status === 400) {
        // Older Strapi versions can reject the new attribution field before saving any inquiry.
        const issue = (await response.json().catch(() => null))?.error;
        if (issue?.name === 'ValidationError' &&
            (issue.details?.key === 'leadSource' || issue.message === 'Invalid key leadSource')) {
          const { leadSource, ...inquiry } = data;
          response = await sendInquiry(inquiry);
        }
      }
      if (!response.ok) throw new Error('Inquiry was not accepted');
      setStatus('success');
    } catch {
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="py-6" role="status">
        <h2 className="text-2xl font-semibold text-slate-950 dark:text-white">Your inquiry was received.</h2>
        <p className="mt-3 text-slate-600 dark:text-slate-300">We&apos;ll follow up at the email address you provided.</p>
        <button type="button" onClick={() => setStatus('idle')} className="sales-button mt-6">
          Send another inquiry
        </button>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={handleSubmit} aria-label="Project inquiry" className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label htmlFor={field.name} className="mb-2 block text-sm font-semibold">{field.label}</label>
            <input
              id={field.name}
              name={field.name}
              type={field.type}
              autoComplete={'autoComplete' in field ? field.autoComplete : undefined}
              required={'required' in field && field.required}
              defaultValue={field.name === 'subject' ? initialSubject : undefined}
              maxLength={field.name === 'phone' ? 64 : 255}
              className="sales-field"
            />
          </div>
        ))}
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block text-sm font-semibold">What business outcome would you like to achieve?</label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="sales-field"
          placeholder="Describe the current process, the result you need, and how you would measure success. Include any data, ownership or access requirements."
        />
      </div>
      {status === 'error' && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2.5 text-sm text-red-900 dark:bg-red-950 dark:text-red-200">
          We couldn&apos;t confirm your inquiry. Check the form and try again, or email{' '}
          <a className="font-semibold underline" href="mailto:support@helpables.org">support@helpables.org</a>.
        </p>
      )}
      <p className="text-sm text-slate-600 dark:text-slate-300">
        We use these details to respond to your inquiry. <Link href="/privacy" className="font-medium underline">Privacy policy</Link>
      </p>
      <button type="submit" disabled={!ready || status === 'loading'} className="sales-button">
        {status === 'loading' ? 'Sending…' : 'Send inquiry'}
      </button>
    </form>
  );
}

function ContactContent() {
  const params = useSearchParams();
  const offer = getOffer(params.get('offer'));
  const team = offer ? undefined : teammateById(params.get('team'));
  const outcome = team ?? outcomes.find(item => item.id === offer?.id);
  const activeTab = params.get('tab') === 'booking' ? 'booking' : 'message';
  const fromStorefront = Object.entries(storefrontTags).every(([key, value]) => params.get(key) === value);
  const query = new URLSearchParams(fromStorefront ? storefrontTags : {});
  if (offer) query.set('offer', offer.id);
  if (team) query.set('team', team.id);
  const messageQuery = query.toString();
  const messageHref = messageQuery ? `/contact?${messageQuery}` : '/contact';
  query.set('tab', 'booking');
  const bookingHref = `/contact?${query}`;

  return (
    <div className="sales-hero min-h-[70vh] bg-[#f9faf9] dark:bg-[#0c1519]">
      <div className="container-custom grid gap-8 py-14 sm:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
        <div>
          <h1 className="max-w-lg text-4xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-5xl">
            {outcome?.title || 'What outcome can we help you achieve?'}
          </h1>
          <p className="mt-4 max-w-lg text-lg leading-8 text-slate-600 dark:text-slate-300">
            {outcome?.outcome || 'Tell us what needs to change in your business. We’ll explore an appropriate solution and agree on scope, success measures, ownership and commercial terms before work starts.'}
          </p>
          {!previewReadOnly && (
            <a className="mt-6 inline-flex font-semibold text-emerald-800 hover:underline dark:text-emerald-300" href="mailto:support@helpables.org">
              support@helpables.org
            </a>
          )}
        </div>

        <section aria-label="Contact options" className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-700 dark:bg-[#101e22] sm:p-7">
          <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="How to contact us">
            {([
              ['message', 'Send an inquiry', messageHref],
              ['booking', 'Book a discovery call', bookingHref],
            ] as const).map(([value, label, href]) => (
              <Link
                key={value}
                href={href}
                scroll={false}
                aria-current={activeTab === value ? 'page' : undefined}
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-700 hover:border-emerald-600 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 aria-[current=page]:border-emerald-700 aria-[current=page]:bg-emerald-50 aria-[current=page]:text-emerald-900 dark:border-slate-600 dark:text-slate-200 dark:aria-[current=page]:border-emerald-500 dark:aria-[current=page]:bg-[#193d32] dark:aria-[current=page]:text-emerald-200"
              >
                {label}
              </Link>
            ))}
          </div>
          {previewReadOnly ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">This preview is read-only. Messages and bookings are disabled.</p>
          ) : (
            <>
              <div hidden={activeTab !== 'message'}>
                <ContactForm key={team?.id ?? offer?.id ?? 'general'} initialSubject={outcome ? `${outcome.title} inquiry` : offer?.subject ?? ''} fromStorefront={fromStorefront} />
              </div>
              {activeTab === 'booking' && <CalendlyWidget attribution={fromStorefront ? storefrontTags : undefined} />}
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <Suspense fallback={<div className="container-custom py-14" role="status">Loading contact options…</div>}>
      <ContactContent />
    </Suspense>
  );
}
