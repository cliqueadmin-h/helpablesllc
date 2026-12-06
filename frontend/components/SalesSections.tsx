import Link from 'next/link';
import { blueprintStoreHref, capabilities, consultationHref, offers } from '@/lib/sales-offer';

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-24 border-t border-slate-200 py-16 dark:border-slate-800 sm:py-20">
      <div className="container-custom">
        <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Choose a starting package
        </h2>
        <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">
          Prices in USD. We confirm scope and external costs before work starts.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {offers.map((offer) => (
            <article key={offer.id} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-700 dark:bg-slate-900 sm:p-7">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{offer.title}</h3>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                <strong className="font-heading text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">{offer.price}</strong>
                <span className="text-sm text-slate-600 dark:text-slate-300">{offer.basis}</span>
              </p>
              <p className="mb-7 mt-4 text-sm leading-6 text-slate-600 dark:text-slate-300">{offer.description}</p>
              <details className="mb-4 text-sm text-slate-700 dark:text-slate-300">
                <summary className="cursor-pointer font-semibold">What’s included</summary>
                <dl className="mt-2 space-y-2">
                  <div><dt className="font-semibold">Deliverables</dt><dd>{offer.deliverables}</dd></div>
                  <div><dt className="font-semibold">Exclusions</dt><dd>{offer.exclusions}</dd></div>
                  <div><dt className="font-semibold">Timeline</dt><dd>{offer.timeline}</dd></div>
                  <div><dt className="font-semibold">Revisions</dt><dd>{offer.revision}</dd></div>
                  <div><dt className="font-semibold">Acceptance</dt><dd>{offer.acceptance}</dd></div>
                </dl>
              </details>
              <Link
                href={offer.id === 'discovery' && process.env.NEXT_PUBLIC_ENABLE_BLUEPRINT_CHECKOUT === 'true' ? blueprintStoreHref : `/contact?offer=${offer.id}`}
                className="mt-auto inline-flex w-fit items-center gap-2 rounded-sm font-semibold text-emerald-800 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 dark:text-emerald-300"
              >
                {offer.id === 'discovery' && process.env.NEXT_PUBLIC_ENABLE_BLUEPRINT_CHECKOUT === 'true' ? 'Buy the blueprint' : offer.linkText} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CapabilitySection() {
  return (
    <section className="border-t border-slate-200 py-16 dark:border-slate-800 sm:py-20">
      <div className="container-custom">
        <h2 className="max-w-2xl text-3xl font-semibold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
          Problems we help solve
        </h2>
        <div className="mt-8 grid gap-x-8 gap-y-5 md:grid-cols-3">
          {capabilities.map((item) => (
            <article key={item.title} className="border-t border-slate-200 py-5 dark:border-slate-700">
              <div aria-hidden="true" className="mb-4 h-1 w-8 rounded-full bg-emerald-500" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{item.title}</h3>
              <p className="mt-3 max-w-sm text-slate-600 dark:text-slate-300">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ConsultationSection() {
  return (
    <section className="border-t border-slate-200 bg-emerald-50 py-14 dark:border-slate-800 dark:bg-[#102621] sm:py-16">
      <div className="container-custom flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-950 dark:text-white">
            Have a larger project in mind?
          </h2>
          <p className="mt-3 max-w-xl text-slate-700 dark:text-slate-300">
            Tell us what you need to build and how you’ll know it works. We’ll help define a first milestone and quote it separately.
          </p>
        </div>
        <Link href={consultationHref} className="sales-button shrink-0">
          Discuss a project <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}


const serviceQuestions = [
  ['What does a starting price cover?', 'One defined milestone at the scope shown. We quote larger work separately before you commit.'],
  ['Which costs are separate?', 'We identify any API, model, hosting, app store, and third-party platform costs in the quote. These costs are separate from the engineering fee.'],
  ['Will a prototype be ready to launch?', 'The Launchpad tests one feature on sample data. Production security, real integrations, hosting, and an app store release are separate work.'],
];

export function FaqSection() {
  return (
    <section className="border-t border-slate-200 py-14 dark:border-slate-800">
      <div className="container-custom">
        <h2 className="mb-5 text-3xl font-semibold text-slate-950 dark:text-white">Before you start</h2>
        {serviceQuestions.map(([question, answer]) => (
          <details key={question} className="border-t border-slate-200 py-4 dark:border-slate-700">
            <summary className="cursor-pointer font-semibold text-emerald-800 dark:text-emerald-300">{question}</summary>
            <p className="mt-2 max-w-2xl text-slate-700 dark:text-slate-300">{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
